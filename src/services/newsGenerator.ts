import { GoogleGenAI, Type } from "@google/genai";
import { Post } from "../types";

export class NewsGeneratorService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  }

  /**
   * Generates a single news post based on a raw headline or topic
   * using the requested priorities and sources logic.
   */
  async generatePostFromHeadline(headline: string, sourceUrl: string): Promise<Partial<Post>> {
    console.log(`Generating detailed post for: ${headline}`);
    
    const response = await this.ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are a top-tier cybersecurity intelligence analyst for BeSave, a high-security isolation infrastructure provider.
      Analyze the following incident: "${headline}" from source ${sourceUrl}.
      
      Requirements:
      1. Language: Russian.
      2. Tone: Brutalist, professional, highly technical, slightly alarmist (security-first).
      3. Content: Detail the impact, potential technical vector (CVE, social engineering, etc.), and what companies should do.
      4. Category: Must be one of: "Утечка данных", "Кража средств", "Кибервойна", "Уязвимость", "Инфраструктура".
      5. Branding: BeSave represents the "Return Point" (Точка возврата) - ultimate isolation.
      6. Visuals: Generate a UNIQUE SVG image (as a string) in a brutalist technical style. 
         - Colors: use #000000, #FFFFFF, #FF5C00 (security orange), #18181b (zinc-900). 
         - Style: lines, grids, blocky shapes, monospaced text elements, high contrast. 
         - NO ROUNDED CORNERS. 
         - Aspect ratio: 21:9.
         
      Output MUST be JSON matching:
      {
        "title": "Short punchy title in Russian",
        "excerpt": "Brief 1-2 sentence shocking summary",
        "content": "Deep technical analysis (3-4 paragraphs)",
        "category": "category name",
        "svgImage": "<svg ...></svg>",
        "isVerified": true,
        "verificationNote": "Brief technical evidence or source reference",
        "originalUrl": "${sourceUrl}"
      }`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            excerpt: { type: Type.STRING },
            content: { type: Type.STRING },
            category: { type: Type.STRING },
            svgImage: { type: Type.STRING },
            isVerified: { type: Type.BOOLEAN },
            verificationNote: { type: Type.STRING },
            originalUrl: { type: Type.STRING }
          },
          required: ["title", "excerpt", "content", "category", "svgImage"]
        }
      }
    });

    try {
      const data = JSON.parse(response.text);
      return {
        ...data,
        isAiTranslated: true,
        sourceLinks: [sourceUrl]
      };
    } catch (e) {
      console.error("Failed to parse AI response", e);
      throw e;
    }
  }

  async savePost(post: Partial<Post>) {
    const res = await fetch("/api/save-news", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(post)
    });
    return res.json();
  }
}
