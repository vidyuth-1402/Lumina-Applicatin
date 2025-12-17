import { GoogleGenAI, Type } from "@google/genai";
import { Idea, Platform, UserSettings, EnergyLevel } from "../types";

// Initialize Gemini
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
const MODEL_NAME = "gemini-2.5-flash";

/**
 * AI SERVICE LAYER
 */

export const generateIdeas = async (
  settings: UserSettings
): Promise<Idea[]> => {
  try {
    const prompt = `Act as an elite content strategist. Generate 4 high-impact content concepts for the "${settings.niche}" niche, targeting "${settings.audience}". 
    The tone should be "${settings.tone}".
    Classify the energy required to produce them (Low Voltage, Balanced, High Voltage).`;

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        systemInstruction: "You are Lumina, a sophisticated creative OS. Output strictly valid JSON.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              format: { type: Type.STRING },
              energyLevel: { type: Type.STRING, enum: ["Low Voltage", "Balanced", "High Voltage"] },
            },
            required: ["title", "description", "format", "energyLevel"],
          },
        },
      },
    });

    const rawData = JSON.parse(response.text || "[]");
    return rawData.map((item: any) => ({
      ...item,
      id: crypto.randomUUID(),
      createdAt: Date.now(),
    }));
  } catch (error) {
    console.error("AI Service Error:", error);
    return [];
  }
};

export const repurposeContent = async (
  idea: Idea,
  platforms: Platform[]
): Promise<Record<string, any>> => {
  try {
    const prompt = `Transform this core concept into platform-native content:
    Title: "${idea.title}"
    Context: "${idea.description}"
    
    Platforms needed: ${platforms.join(", ")}.
    
    For Instagram: Provide caption & hashtags.
    For LinkedIn: Professional thought-leadership post.
    For Twitter: A 3-tweet thread.
    For TikTok: A visual script with timing.
    `;

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            instagram: {
              type: Type.OBJECT,
              properties: { caption: { type: Type.STRING }, hashtags: { type: Type.ARRAY, items: { type: Type.STRING } } },
            },
            tiktok: {
              type: Type.OBJECT,
              properties: { script: { type: Type.STRING }, hook: { type: Type.STRING } },
            },
            linkedin: {
              type: Type.OBJECT,
              properties: { post: { type: Type.STRING } },
            },
            twitter: {
              type: Type.OBJECT,
              properties: { thread: { type: Type.ARRAY, items: { type: Type.STRING } } },
            },
          },
        },
      },
    });

    return JSON.parse(response.text || "{}");
  } catch (error) {
    console.error("AI Service Error:", error);
    return {};
  }
};
