import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc, serverTimestamp, query, orderBy, limit, getDocs, deleteDoc } from 'firebase/firestore';
import dotenv from 'dotenv';
import { GoogleGenAI, Type } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const configRaw = fs.readFileSync(path.join(__dirname, 'firebase-applet-config.json'), 'utf8');
const firebaseConfig = JSON.parse(configRaw);

const firebaseApp = initializeApp(firebaseConfig);
const db = getFirestore(firebaseApp, firebaseConfig.firestoreDatabaseId);

const ai = new GoogleGenAI({ 
  apiKey: process.env.GEMINI_API_KEY!,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

async function startServer() {
  const app = express();
  const PORT = 3000;
  app.use(express.json());

  // Health check endpoint
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Generate news text using DeepSeek with Gemini fallback
  app.post("/api/generate-news-text", async (req, res) => {
    try {
      const { excludeTitles } = req.body || {};
      const deepseekKey = process.env.BESAVE_API_KEY;
      let newsObject;

      const excludePrompt = excludeTitles && excludeTitles.length > 0 
        ? `\nIMPORTANT: Do NOT generate anything similar to these existing articles: ${excludeTitles.join(", ")}`
        : "";

      if (deepseekKey) {
        console.log("Attempting news generation with DeepSeek...");
        try {
          const dReq = await fetch("https://api.deepseek.com/chat/completions", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "Authorization": `Bearer ${deepseekKey}`
            },
            body: JSON.stringify({
              model: "deepseek-chat",
              response_format: { type: "json_object" },
              messages: [
                { 
                  role: "system", 
                  content: "You are an expert cybersecurity analyst. Produce a strict JSON object as output." 
                },
                { 
                  role: "user", 
                  content: `Recall or invent a detailed, highly realistic news article about a major cyber attack, hack, data breach, or fraud resulting in financial losses. Prefer incidents in Russia if available, otherwise global. Include precise technical details.${excludePrompt}
    The response MUST be strictly in Russian, sounding very professional and analytical, like a security report. 
    Output exactly JSON matching this schema:
    {
      "title": "Analytical title of the incident in Russian",
      "excerpt": "Short 2 sentence summary in Russian",
      "content": "Full detailed article in Russian",
      "originalUrl": "A VALID and SPECIFIC URL to the news article or official incident report. If invented, it must look like a deep link to a news site (e.g. kommersant.ru/doc/...) and NOT a generic home page like bug bounty or company main page.",
      "category": "One of: Кибербезопасность, Утечка данных, Финансовый сектор, Корпоративное хранилище"
    }` 
                }
              ]
            })
          });

          if (dReq.ok) {
            const dData = await dReq.json();
            newsObject = JSON.parse(dData.choices[0].message.content);
            console.log("DeepSeek generation successful.");
          } else {
            console.warn("DeepSeek API failed, falling back to Gemini...");
          }
        } catch (dsErr) {
          console.error("DeepSeek Error, falling back to Gemini:", dsErr);
        }
      }

      // Gemini Fallback if DeepSeek is missing or failed
      if (!newsObject) {
        console.log("Generating news text with Gemini...");
        const gRes = await ai.models.generateContent({
          model: "gemini-3.5-flash",
          contents: `Generate a detailed, highly realistic news article about a major cyber attack, hack, data breach, or fraud. 
          Prefer incidents in Russia if possible. Include precise technical details. ${excludePrompt}
          The response MUST be in Russian, professional and analytical.
          Return ONLY a JSON object.`,
          config: {
            responseMimeType: "application/json",
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                excerpt: { type: Type.STRING },
                content: { type: Type.STRING },
                originalUrl: { type: Type.STRING },
                category: { 
                  type: Type.STRING,
                  enum: ["Кибербезопасность", "Утечка данных", "Финансовый сектор", "Корпоративное хранилище"]
                }
              },
              required: ["title", "excerpt", "content", "originalUrl", "category"]
            }
          }
        });
        
        if (gRes.text) {
          newsObject = JSON.parse(gRes.text);
          console.log("Gemini generation successful.");
        } else {
          throw new Error("Failed to generate news text with Gemini fallback.");
        }
      }

      // Step 2: Verify and Fact-Check news content with Gemini using Search Grounding (Server-side)
      console.log("Verifying news content with Gemini Search Grounding...");
      const verificationPrompt = `You are a Senior Cybersecurity Fact-Checker and OSINT Analyst. 
      Analyze this news item: ${JSON.stringify(newsObject)}
      
      Tasks:
      1. Use Google Search to verify if this incident (or a similar one) is real or plausible.
      2. If fake, mark isVerified as false and explain in verificationNote.
      3. If real, correct any inaccuracies.
      4. Improve the Russian phrasing to be professional.
      5. Standardize category.
      
      Return a JSON object matching:
      {
        "title": "string",
        "excerpt": "string",
        "content": "string",
        "originalUrl": "string",
        "category": "string",
        "isVerified": boolean,
        "verificationNote": "string",
        "sourceLinks": ["string"]
      }`;

      const vRes = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: verificationPrompt,
        config: {
          tools: [{ googleSearch: {} }],
          responseMimeType: "application/json"
        }
      });

      let verifiedData = newsObject;
      if (vRes.text) {
        try {
          verifiedData = JSON.parse(vRes.text);
          const groundingLinks = vRes.candidates?.[0]?.groundingMetadata?.groundingChunks
            ?.map(chunk => chunk.web?.uri)
            .filter((uri): uri is string => !!uri) || [];
          
          if (groundingLinks.length > 0 && (!verifiedData.sourceLinks || verifiedData.sourceLinks.length === 0)) {
            verifiedData.sourceLinks = groundingLinks;
          }
        } catch (pe) {
          console.error("JSON parse error for verification:", pe);
        }
      }

      // Step 3: Generate SVG with Gemini (Server-side)
      console.log("Generating SVG...");
      const svgPrompt = `Generate a dark-themed, futuristic, clean vector SVG illustration for: "${verifiedData.title}". 
      Return ONLY raw <svg> HTML element with viewBox="0 0 800 600". No markdown.`;
      
      const sRes = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: svgPrompt
      });

      let svgImage = sRes.text || "";
      if (svgImage.includes("<svg")) {
          // Basic cleanup
          svgImage = svgImage.substring(svgImage.indexOf("<svg"), svgImage.lastIndexOf("</svg>") + 6);
      }

      res.json({ ...verifiedData, svgImage });
    } catch (e) {
      console.error("News Generation Pipeline Failed:", e);
      res.status(500).json({ error: String(e) });
    }
  });

  // Save news endpoint (Simplified since generation is now one-step)
  app.post("/api/save-news", async (req, res) => {
    try {
      const data = req.body;
      if (!data.title) {
        return res.status(400).json({ error: "Missing title" });
      }

      console.log("Saving verified news to Firestore:", data.title);
      const docRef = await addDoc(collection(db, "posts"), {
        title: data.title,
        excerpt: data.excerpt,
        content: data.content,
        originalUrl: data.originalUrl || "",
        category: data.category || "Кибербезопасность",
        svgImage: data.svgImage || "",
        createdAt: serverTimestamp(),
        isAiTranslated: true,
        isVerified: data.isVerified ?? true,
        verificationNote: data.verificationNote || "",
        sourceLinks: data.sourceLinks || [],
      });

      // Maintain posts for the last year
      const now = Date.now();
      const oneYearAgo = now - (365 * 24 * 60 * 60 * 1000);
      const q = query(collection(db, "posts"), limit(100));
      const querySnapshot = await getDocs(q);
      
      for (const d of querySnapshot.docs) {
        const docData = d.data();
        if (docData.createdAt && docData.createdAt.toMillis() < oneYearAgo) {
          await deleteDoc(d.ref);
        }
      }

      res.json({ status: "saved", id: docRef.id });
    } catch (e) {
      console.error("Save News Failed:", e);
      res.status(500).json({ error: String(e) });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
