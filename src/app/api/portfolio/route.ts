import { NextRequest } from "next/server";
import { successResponse, errorResponse } from "@/lib/api-response";
import prisma from "@/lib/db";

export async function GET(request: NextRequest) {
  try {
    const portfolios = await prisma.portfolio.findMany({
      include: { holdings: true },
      orderBy: { createdAt: "desc" }
    });
    
    // Auto-create default portfolio if none exists
    if (portfolios.length === 0) {
      const defaultPortfolio = await prisma.portfolio.create({
        data: { name: "Primary Investment Portfolio" },
        include: { holdings: true }
      });
      return successResponse([defaultPortfolio]);
    }
    
    return successResponse(portfolios);
  } catch (error) {
    console.error("[GET /api/portfolio Error]:", error);
    return errorResponse("Failed to fetch portfolios", 500);
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { symbol, companyName, quantity, buyPrice, type = "BUY" } = body;
    
    if (!symbol || !quantity || !buyPrice) {
      return errorResponse("Symbol, quantity, and buy price are required", 400);
    }

    const qty = parseFloat(quantity);
    const price = parseFloat(buyPrice);
    if (isNaN(qty) || qty <= 0 || isNaN(price) || price <= 0) {
      return errorResponse("Quantity and price must be positive numbers", 400);
    }

    // Retrieve or create Primary Portfolio
    let portfolio = await prisma.portfolio.findFirst();
    if (!portfolio) {
      portfolio = await prisma.portfolio.create({
        data: { name: "Primary Investment Portfolio" }
      });
    }

    // Check if we already own this asset to adjust positions
    const existingHolding = await prisma.portfolioHolding.findFirst({
      where: {
        portfolioId: portfolio.id,
        symbol: symbol.toUpperCase()
      }
    });

    if (type === "SELL") {
      if (!existingHolding || existingHolding.quantity < qty) {
        return errorResponse(`Insufficient shares of ${symbol.toUpperCase()} to sell. You currently own ${existingHolding?.quantity || 0} shares.`, 400);
      }

      if (existingHolding.quantity === qty) {
        // Sold entire position, delete holding
        await prisma.portfolioHolding.delete({
          where: { id: existingHolding.id }
        });
        return successResponse({ message: "Position fully closed" }, 200);
      } else {
        // Reduce position size
        const updatedHolding = await prisma.portfolioHolding.update({
          where: { id: existingHolding.id },
          data: {
            quantity: existingHolding.quantity - qty
          }
        });
        return successResponse(updatedHolding, 200);
      }
    } else {
      // BUY type transaction
      if (existingHolding) {
        // Average up/down cost basis
        const newQty = existingHolding.quantity + qty;
        const newAvgPrice = ((existingHolding.quantity * existingHolding.buyPrice) + (qty * price)) / newQty;

        const updatedHolding = await prisma.portfolioHolding.update({
          where: { id: existingHolding.id },
          data: {
            quantity: newQty,
            buyPrice: newAvgPrice
          }
        });
        return successResponse(updatedHolding, 200);
      } else {
        // New asset holding
        const newHolding = await prisma.portfolioHolding.create({
          data: {
            portfolioId: portfolio.id,
            symbol: symbol.toUpperCase(),
            companyName: companyName || symbol,
            quantity: qty,
            buyPrice: price
          }
        });
        return successResponse(newHolding, 201);
      }
    }
  } catch (error) {
    console.error("[POST /api/portfolio Error]:", error);
    return errorResponse("Failed to create portfolio holding", 500);
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    if (!id) {
      return errorResponse("ID is required", 400);
    }

    await prisma.portfolioHolding.delete({
      where: { id }
    });

    return successResponse({ message: "Holding deleted successfully" });
  } catch (error) {
    console.error("[DELETE /api/portfolio Error]:", error);
    return errorResponse("Failed to delete portfolio holding", 500);
  }
}
