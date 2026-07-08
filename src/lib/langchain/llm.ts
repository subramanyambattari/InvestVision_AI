import { ChatGoogleGenerativeAI } from "@langchain/google-genai";

/**
 * Singleton configuration for the Gemini LLM via LangChain.
 * Centralizes the model configuration for consistency across all AI agents.
 */
export const geminiModel = new ChatGoogleGenerativeAI({
  model: "gemini-2.5-flash",
  maxOutputTokens: 8192, // Increased from 2048 to prevent truncation of large JSON analysis schemas
  temperature: 0.2, // Low temperature for consistent, analytical responses
  apiKey: process.env.GEMINI_API_KEY,
});
