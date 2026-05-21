import { useEffect, useRef } from 'react';
import { collection, query, orderBy, limit, getDocs } from 'firebase/firestore';
import { db } from '../firebase';
import { GoogleGenAI } from '@google/genai';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export function NewsGenerator() {
  const isGenerating = useRef(false);

  useEffect(() => {
    const checkAndGenerate = async () => {
      if (isGenerating.current) return;
      
      try {
        const postsRef = collection(db, 'posts');
        const countSnapshot = await getDocs(query(postsRef, limit(7)));
        
        let shouldGenerate = false;
        let countNeeded = 0;

        if (countSnapshot.size < 7) {
          shouldGenerate = true;
          countNeeded = 7 - countSnapshot.size;
        } else {
          // Normal bi-weekly generation check
          const latestQ = query(postsRef, limit(1));
          const snapshot = await getDocs(latestQ);
          if (!snapshot.empty) {
            const latestPost = snapshot.docs[0].data();
            if (latestPost.createdAt) {
              const createdAtDate = latestPost.createdAt.toDate();
              const daysSinceLastPost = (Date.now() - createdAtDate.getTime()) / (1000 * 60 * 60 * 24);
              if (daysSinceLastPost > 3.5) {
                shouldGenerate = true;
                countNeeded = 1;
              }
            }
          }
        }

        if (shouldGenerate) {
          isGenerating.current = true;
          console.log(`Triggering news generation (${countNeeded} posts needed)...`);
          
          for (let i = 0; i < countNeeded; i++) {
            // 1. Get text from DeepSeek via backend
            const textRes = await fetch("/api/generate-news-text", {
                method: "POST"
            });
            const textData = await textRes.json();
            
            if (textData.error) {
                console.error(`DeepSeek Error: ${textData.error}`);
                continue;
            }

          // 2. Verify and Fact-Check news content with Gemini using Search Grounding
          console.log("Verifying and Fact-Checking news content with Gemini Search Grounding...");
          const verificationPrompt = `You are a Senior Cybersecurity Fact-Checker and OSINT Analyst. 
Analyze the following news object:
${JSON.stringify(textData)}

Your task:
1. Use Google Search to verify if this incident (or a very similar one) actually happened or is technically plausible in the current landscape.
2. If the news is fake or a hallucination, mark isVerified as false and explain why in verificationNote.
3. If it's real but needs correction (e.g. date, scale, companies involved), fix it.
4. Check if the URL looks like a real news link.
5. Improve the Russian phrasing to be professional and natural.
6. Standardize categories.

Output exactly the final, verified JSON object and NOTHING ELSE. No markdown.
The JSON schema MUST match:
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
            model: "gemini-3-flash-preview",
            contents: verificationPrompt,
            config: {
              tools: [{ googleSearch: {} }]
            }
          });

          let verifiedData = textData;
          try {
            const vText = vRes.text?.replace(/```json/g, '').replace(/```/g, '').trim();
            if (vText) {
              verifiedData = JSON.parse(vText);
              
              // Extract grounding links if missing in JSON but present in metadata
              const groundingLinks = vRes.candidates?.[0]?.groundingMetadata?.groundingChunks
                ?.map(chunk => chunk.web?.uri)
                .filter((uri): uri is string => !!uri) || [];
              
              if (groundingLinks.length > 0 && (!verifiedData.sourceLinks || verifiedData.sourceLinks.length === 0)) {
                verifiedData.sourceLinks = groundingLinks;
              }
            }
          } catch (pe) {
            console.error("Failed to parse Gemini verification response:", pe);
          }

          // 3. Generate SVG using Gemini in frontend (skill requirement)
          console.log("Generating SVG in frontend with Gemini...");
          const svgPrompt = `Generate a corresponding abstract SVG illustration representing the core concept of this cyber incident: "${verifiedData.title}". 
          The style must be dark-themed, futuristic, clean vector art.
          Return ONLY a raw, valid <svg> HTML element. No markdown formatting, no code blocks, just the raw SVG string. Make sure it has viewBox="0 0 800 600".`;
          
          const geminiRes = await ai.models.generateContent({
            model: 'gemini-3-flash-preview',
            contents: svgPrompt
          });

          let svgImage = geminiRes.text || "";
          // Cleanup markdown blocks if any
          if (svgImage.includes("```xml")) svgImage = svgImage.split("```xml")[1].split("```")[0].trim();
          else if (svgImage.includes("```html")) svgImage = svgImage.split("```html")[1].split("```")[0].trim();
          else if (svgImage.includes("```svg")) svgImage = svgImage.split("```svg")[1].split("```")[0].trim();
          else if (svgImage.includes("```")) svgImage = svgImage.split("```")[1].split("```")[0].trim();

          // 4. Save to Firestore via backend
          const saveRes = await fetch("/api/save-news", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ ...verifiedData, svgImage })
          });
          
          const result = await saveRes.json();
          if (result.error) {
              console.error("Save Error:", result.error);
          } else {
              console.log("Automatically generated and saved post:", result);
          }
        }
      }
    } catch (err) {
        console.error("News Generation Error:", err);
      } finally {
        isGenerating.current = false;
      }
    };

    const timeout = setTimeout(() => {
        checkAndGenerate();
    }, 1000);
    
    return () => clearTimeout(timeout);
  }, []);

  return null;
}
