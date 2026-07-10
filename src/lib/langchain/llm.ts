import { ChatGroq } from "@langchain/groq";

/**
 * Singleton configuration for the Groq LLM via LangChain.
 * Swapped from Gemini to Llama 3.3 on Groq for higher rate limits.
 */
export const geminiModel = new ChatGroq({
  model: "llama-3.3-70b-versatile",
  temperature: 0.2, // Low temperature for consistent, analytical responses
  apiKey: process.env.GROQ_API_KEY,
});
