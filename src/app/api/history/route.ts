import { NextResponse } from "next/server";
import { getAllAnalyses } from "@/services/history-service";
import { successResponse, errorResponse } from "@/lib/api-response";

export async function GET() {
  try {
    const history = await getAllAnalyses();
    return successResponse(history);
  } catch (error) {
    console.error("[GET /api/history Error]:", error);
    return errorResponse("Failed to fetch investment history", 500);
  }
}
