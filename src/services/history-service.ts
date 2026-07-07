import prisma from "@/lib/db";

/**
 * Service Layer for Investment History Database Operations
 * Strictly isolates Prisma queries from Next.js HTTP routes.
 */

export async function saveInvestmentAnalysis(companyName: string, ticker: string | null, aiData: any) {
  return await prisma.investmentAnalysis.create({
    data: {
      companyName,
      ticker,
      investmentScore: aiData.investmentScore,
      confidence: aiData.confidence,
      summary: aiData.companyOverview + "\n\n" + aiData.businessSummary, // Combine overviews
      newsSummary: aiData.latestNewsSummary,
      futureOutlook: aiData.futureOutlook,
      strengths: aiData.strengths,
      weaknesses: aiData.weaknesses,
      opportunities: aiData.opportunities,
      threats: aiData.threats,
      pros: aiData.pros,
      cons: aiData.cons,
      risks: aiData.risks,
      recommendation: aiData.recommendation,
    },
  });
}

export async function getAllAnalyses() {
  return await prisma.investmentAnalysis.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });
}

export async function deleteAnalysis(id: string) {
  return await prisma.investmentAnalysis.delete({
    where: { id },
  });
}
