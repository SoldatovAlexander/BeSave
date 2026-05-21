import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc, serverTimestamp, query, orderBy, limit, getDocs, deleteDoc } from 'firebase/firestore';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const configRaw = fs.readFileSync(path.join(__dirname, 'firebase-applet-config.json'), 'utf8');
const firebaseConfig = JSON.parse(configRaw);

const firebaseApp = initializeApp(firebaseConfig);
const db = getFirestore(firebaseApp, firebaseConfig.firestoreDatabaseId);

async function startServer() {
  const app = express();
  const PORT = 3000;
  app.use(express.json());

  // Health check endpoint
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Generate news text using DeepSeek (Backend because of API key)
  app.post("/api/generate-news-text", async (req, res) => {
    try {
      const deepseekKey = process.env.BESAVE_API_KEY;
      if (!deepseekKey) {
        return res.status(500).json({ error: "Ключ BESAVE_API_KEY (DeepSeek) не найден в секретах. Пожалуйста, добавьте его." });
      }

      console.log("Generating text with DeepSeek...");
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
              content: `Recall or invent a detailed, highly realistic news article about a major cyber attack, hack, data breach, or fraud resulting in financial losses. Prefer incidents in Russia if available, otherwise global. Include precise technical details.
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

      if (!dReq.ok) {
        const errText = await dReq.text();
        throw new Error(`Ошибка DeepSeek API: ${errText}`);
      }

      const dData = await dReq.json();
      const rawText = dData.choices[0].message.content;
      
      const newsObject = JSON.parse(rawText);
      res.json(newsObject);
    } catch (e) {
      console.error(e);
      res.status(500).json({ error: String(e) });
    }
  });

  // Save the complete news post (text from DeepSeek + SVG from Gemini frontend)
  app.post("/api/save-news", async (req, res) => {
    try {
      const data = req.body;
      if (!data.title || !data.svgImage) {
        return res.status(400).json({ error: "Недопустимый формат данных" });
      }

      console.log("Saving news to Firestore:", data.title);
      const docRef = await addDoc(collection(db, "posts"), {
        title: data.title,
        excerpt: data.excerpt,
        content: data.content,
        originalUrl: data.originalUrl || "",
        category: data.category || "Кибербезопасность",
        svgImage: data.svgImage,
        createdAt: serverTimestamp(),
        isAiTranslated: true,
        isVerified: data.isVerified || false,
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
      console.error(e);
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
