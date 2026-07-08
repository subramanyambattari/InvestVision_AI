import prisma from "@/lib/db";

/**
 * Service Layer for Investment History Database Operations
 * Strictly isolates Prisma queries from Next.js HTTP routes.
 */

export async function saveInvestmentAnalysis(
  companyName: string, 
  ticker: string | null, 
  aiData: any,
  profileData?: any
) {
  return await prisma.investmentAnalysis.create({
    data: {
      companyName,
      ticker: profileData?.ticker || ticker,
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
      // Finnhub & Logo.dev Metadata
      logoUrl: profileData?.logoUrl || null,
      exchange: profileData?.exchange || null,
      country: profileData?.country || null,
      website: profileData?.website || null,
      price: profileData?.price ? parseFloat(profileData.price) : null,
      industry: profileData?.industry || null,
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
