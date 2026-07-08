import { StructuredOutputParser } from "@langchain/core/output_parsers";
import { z } from "zod";

/**
 * Defines the strict expected JSON structure for the Investment Analysis Report.
 * We use Zod for runtime validation and to force the LLM to output exactly these fields.
 */
export const investmentAnalysisSchema = z.object({
  companyOverview: z.string().describe("A brief overview of the company"),
  industry: z.string().describe("The primary industry the company operates in"),
  ceo: z.string().describe("The current CEO of the company"),
  marketCap: z.string().describe("The approximate market capitalization (e.g., '$2.5 Trillion')"),
  businessSummary: z.string().describe("Detailed summary of the company's core business model and revenue streams"),
  
  // SWOT
  strengths: z.array(z.string()).describe("List of key competitive strengths"),
  weaknesses: z.array(z.string()).describe("List of key weaknesses or vulnerabilities"),
  opportunities: z.array(z.string()).describe("List of growth opportunities"),
  threats: z.array(z.string()).describe("List of external threats (competitors, regulation, etc)"),
  
  // Pros, Cons & Risks
  pros: z.array(z.string()).describe("Reasons to invest in the company"),
  cons: z.array(z.string()).describe("Reasons to avoid investing in the company"),
  risks: z.array(z.string()).describe("Specific financial or market risks"),
  
  // Analysis
  investmentScore: z.number().min(0).max(100).describe("An investment score from 0 to 100 based on fundamentals and outlook"),
  confidence: z.number().min(0).max(100).describe("The AI's confidence level in this analysis from 0 to 100"),
  recommendation: z.enum(["INVEST", "PASS"]).describe("Final recommendation: strictly 'INVEST' or 'PASS'"),
  
  // Future and News
  futureOutlook: z.string().describe("The AI's projection of the company's future performance"),
  latestNewsSummary: z.string().describe("A summary of the most recent and relevant news affecting the company based on search results"),
});

/**
 * The output parser that forces the LLM to return strictly typed JSON
 * matching the comprehensive investment schema.
 */
export const investmentOutputParser = StructuredOutputParser.fromZodSchema(investmentAnalysisSchema);
