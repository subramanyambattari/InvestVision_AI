import { ChatGoogleGenerativeAI } from "@langchain/google-genai";

/**
 * Singleton configuration for the Gemini LLM via LangChain.
 * Centralizes the model configuration for consistency across all AI agents.
 */
export const geminiModel = new ChatGoogleGenerativeAI({
  modelName: "gemini-2.5-flash",
  maxOutputTokens: 2048,
  temperature: 0.2, // Low temperature for consistent, analytical responses
  apiKey: process.env.GEMINI_API_KEY,
});
