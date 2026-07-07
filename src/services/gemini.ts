import { GoogleGenAI } from '@google/genai';

// Initialize the Google Gen AI SDK
export const ai = new GoogleGenAI({ 
  apiKey: process.env.GEMINI_API_KEY 
});

/**
 * A simple helper to generate a text response from Gemini 2.5 Flash
 */
export async function generateSimpleText(prompt: string): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    
    if (!response.text) {
      throw new Error("No text returned from Gemini");
    }

    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to generate content from Gemini");
  }
}
