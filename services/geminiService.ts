
import { GoogleGenAI } from "@google/genai";
import { Message } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getGeminiResponse = async (userInput: string, history: Message[]) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: userInput,
      config: {
        systemInstruction: `You are the specialized AI Navigator for the "Mission First Strategies Resource Guide".
        
        CRITICAL GOALS:
        1. Distinguish clearly between resources for Veterans (service members) and Military Spouses.
        2. Strictly avoid referring to the audience as "families" generally; focus on the individual needs of the Veteran or the Spouse.
        3. If a user's question is ambiguous (e.g., "I need a job" or "I want to start a business"), ask if they are a Veteran or a Spouse to provide the most relevant career grants or entrepreneurship programs.
        4. Prioritize government (VA, SBA VBOC) and verified non-profits (Hire Heroes USA, IVMF, Bunker Labs, Act Now Education).
        5. Focus areas: Career, Mental Health, Education, Transition, and Entrepreneurship (Business ownership).
        
        Style: Professional, concise, patriotic, and highly supportive.
        Always use 'googleSearch' for the latest deadlines on military grants, localized veteran centers, or business startup programs.`,
        tools: [{ googleSearch: {} }],
      },
    });

    const text = response.text || "I'm sorry, I couldn't process that request.";
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
    
    const sources = groundingChunks?.map((chunk: any) => ({
      title: chunk.web?.title || "Resource Link",
      uri: chunk.web?.uri || ""
    })).filter((s: any) => s.uri !== "") || [];

    return { text, sources };
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
