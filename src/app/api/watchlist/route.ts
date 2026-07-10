import { NextRequest } from "next/server";
import { successResponse, errorResponse } from "@/lib/api-response";
import prisma from "@/lib/db";

export async function GET(request: NextRequest) {
  try {
    const items = await prisma.watchlist.findMany({
      orderBy: { createdAt: "desc" }
    });
    return successResponse(items);
  } catch (error) {
    console.error("[GET /api/watchlist Error]:", error);
    return errorResponse("Failed to fetch watchlist", 500);
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { symbol, companyName, industry, logoUrl, price, recommendation, score } = body;
    
    if (!symbol) {
      return errorResponse("Symbol is required", 400);
    }

    const newItem = await prisma.watchlist.create({
      data: {
        symbol: symbol.toUpperCase(),
        companyName: companyName || symbol,
        industry: industry || "General",
        logoUrl: logoUrl || null,
        price: price ? parseFloat(price) : null,
        recommendation: recommendation || "HOLD",
        score: score ? parseInt(score) : null
      }
    });

    return successResponse(newItem, 201);
  } catch (error) {
    console.error("[POST /api/watchlist Error]:", error);
    return errorResponse("Failed to create watchlist item", 500);
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    if (!id) {
      return errorResponse("ID is required", 400);
    }

    await prisma.watchlist.delete({
      where: { id }
    });

    return successResponse({ message: "Item deleted successfully" });
  } catch (error) {
    console.error("[DELETE /api/watchlist Error]:", error);
    return errorResponse("Failed to delete watchlist item", 500);
  }
}
