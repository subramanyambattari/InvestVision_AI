-- CreateEnum
CREATE TYPE "Recommendation" AS ENUM ('INVEST', 'PASS');

-- CreateTable
CREATE TABLE "InvestmentAnalysis" (
    "id" TEXT NOT NULL,
    "companyName" TEXT NOT NULL,
    "ticker" TEXT,
    "investmentScore" INTEGER NOT NULL,
    "confidence" INTEGER NOT NULL,
    "summary" TEXT NOT NULL,
    "newsSummary" TEXT NOT NULL,
    "futureOutlook" TEXT NOT NULL,
    "strengths" TEXT[],
    "weaknesses" TEXT[],
    "opportunities" TEXT[],
    "threats" TEXT[],
    "pros" TEXT[],
    "cons" TEXT[],
    "risks" TEXT[],
    "recommendation" "Recommendation" NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "InvestmentAnalysis_pkey" PRIMARY KEY ("id")
);
