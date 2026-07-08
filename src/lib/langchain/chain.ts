import { RunnableSequence } from "@langchain/core/runnables";
import { geminiModel } from "./llm";
import { investmentOutputParser } from "./parsers";
import { investmentInstructionPrompt } from "./prompts";

/**
 * Strips markdown code blocks (e.g. ```json ... ```) returned by Gemini
 * to prevent LangChain output parser from crashing.
 */
const sanitizeJsonOutput = (output: any) => {
  const text = typeof output === "string" ? output : (output.content || "");
  return text.replace(/```json/i, "").replace(/```/g, "").trim();
};

/**
 * The Investment Research AI Chain.
 * This LCEL chain connects the highly engineered investment prompt, 
 * the Gemini 2.5 Flash LLM, and the Zod-based JSON output parser.
 */
export const investmentAiChain = RunnableSequence.from([
  investmentInstructionPrompt,
  geminiModel,
  sanitizeJsonOutput,
  investmentOutputParser,
]);
