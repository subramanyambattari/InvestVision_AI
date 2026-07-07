import { RunnableSequence } from "@langchain/core/runnables";
import { geminiModel } from "./llm";
import { investmentOutputParser } from "./parsers";
import { investmentInstructionPrompt } from "./prompts";

/**
 * The Investment Research AI Chain.
 * This LCEL chain connects the highly engineered investment prompt, 
 * the Gemini 2.5 Flash LLM, and the Zod-based JSON output parser.
 */
export const investmentAiChain = RunnableSequence.from([
  investmentInstructionPrompt,
  geminiModel,
  investmentOutputParser,
]);
