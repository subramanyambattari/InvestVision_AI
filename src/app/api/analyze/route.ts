import { NextRequest } from "next/server";
import { z } from "zod";
import { generateInvestmentReport } from "@/services/ai-service";
import { saveInvestmentAnalysis } from "@/services/history-service";
import { successResponse, errorResponse } from "@/lib/api-response";

// Zod validation for incoming request
const analyzeRequestSchema = z.object({
  companyName: z.string().min(2, "Company name is required"),
  ticker: z.string().optional(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // 1. Validate Payload
    const parsed = analyzeRequestSchema.safeParse(body);
    if (!parsed.success) {
      return errorResponse("Invalid request payload", 400, parsed.error.format());
    }

    const { companyName, ticker } = parsed.data;

    // 2. Generate AI Report (This orchestrates Tavily + LangChain + Gemini internally)
    const reportResult = await generateInvestmentReport(companyName);
    
    if (!reportResult.success || !reportResult.data) {
      return errorResponse(reportResult.error || "AI generation failed", 500, reportResult.details);
    }

    // 3. Automatically Save to PostgreSQL
    const savedRecord = await saveInvestmentAnalysis(companyName, ticker || null, reportResult.data);

    // 4. Return Saved Record
    return successResponse(savedRecord, 201);
    
  } catch (error) {
    console.error("[POST /api/analyze Error]:", error);
    return errorResponse("Internal server error during analysis", 500);
  }
}
