import { NextRequest } from "next/server";
import { z } from "zod";
import { generateInvestmentReport } from "@/services/ai-service";
import { saveInvestmentAnalysis } from "@/services/history-service";
import { getCompanyProfile } from "@/services/finnhub-service";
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

    // 2. Fetch Finnhub Company Profile & Logo
    const companyProfile = await getCompanyProfile(companyName);

    // If company cannot be found on Finnhub, block analysis of non-public companies
    if (!companyProfile) {
      return errorResponse("Company not found. Please search for a valid public company name or stock ticker (e.g. Apple, TSLA, NVIDIA).", 404);
    }

    // 3. Generate AI Report (This orchestrates Tavily + LangChain + Gemini internally)
    const resolvedName = companyProfile.companyName;
    const reportResult = await generateInvestmentReport(resolvedName, companyProfile);
    
    if (!reportResult.success || !reportResult.data) {
      return errorResponse(reportResult.error || "AI generation failed", 500, reportResult.details);
    }

    // 4. Automatically Save to PostgreSQL (Including all profile & logo metadata)
    const savedRecord = await saveInvestmentAnalysis(
      resolvedName, 
      companyProfile?.ticker || ticker || null, 
      reportResult.data,
      companyProfile
    );

    // 4. Return Saved Record
    return successResponse(savedRecord, 201);
    
  } catch (error) {
    console.error("[POST /api/analyze Error]:", error);
    return errorResponse("Internal server error during analysis", 500);
  }
}
