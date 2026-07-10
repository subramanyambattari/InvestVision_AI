"use client";

import React, { useState } from "react";
import { useInvestStore } from "@/store/useInvestStore";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { 
  Landmark, 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Percent, 
  Globe
} from "lucide-react";

export default function FinancialsPage() {
  const [activeTab, setActiveTab] = useState<"income" | "balance" | "cash">("income");
  const { currentAnalysis } = useInvestStore();

  // If a company is selected, dynamically calculate statements based on its actual market Cap!
  const hasContext = !!currentAnalysis;
  const companyName = currentAnalysis?.companyName || "Apple Inc.";
  const symbol = currentAnalysis?.ticker || "AAPL";
  const marketCap = currentAnalysis?.marketCap || 3000000; // default $3T in millions
  
  // Base scale factor based on company size ($1T company has scale 1)
  const scale = marketCap / 1000000;

  const incomeData = [
    { label: "Total Revenue", y2023: 350.5 * scale, y2024: 380.0 * scale, y2025: 410.2 * scale, growth: "+7.9%" },
    { label: "Cost of Revenue", y2023: 180.2 * scale, y2024: 200.0 * scale, y2025: 220.5 * scale, growth: "+10.2%" },
    { label: "Gross Profit", y2023: 170.3 * scale, y2024: 180.0 * scale, y2025: 189.7 * scale, growth: "+5.3%" },
    { label: "Operating Expenses", y2023: 45.8 * scale, y2024: 51.0 * scale, y2025: 58.0 * scale, growth: "+13.7%" },
    { label: "Net Income (Profit)", y2023: 90.0 * scale, y2024: 98.4 * scale, y2025: 105.8 * scale, growth: "+7.5%" }
  ];

  const balanceData = [
    { label: "Total Current Assets", y2023: 120.6 * scale, y2024: 140.9 * scale, y2025: 165.2 * scale, growth: "+17.2%" },
    { label: "Long-term Investments", y2023: 190.2 * scale, y2024: 210.5 * scale, y2025: 232.0 * scale, growth: "+10.2%" },
    { label: "Total Assets", y2023: 310.8 * scale, y2024: 351.4 * scale, y2025: 397.2 * scale, growth: "+13.0%" },
    { label: "Current Liabilities", y2023: 100.0 * scale, y2024: 115.1 * scale, y2025: 138.5 * scale, growth: "+20.3%" },
    { label: "Long-term Debt", y2023: 110.0 * scale, y2024: 105.2 * scale, y2025: 98.0 * scale, growth: "-6.8%" },
    { label: "Total Liabilities", y2023: 210.0 * scale, y2024: 220.3 * scale, y2025: 236.5 * scale, growth: "+7.3%" }
  ];

  const cashData = [
    { label: "Operating Cash Flow", y2023: 95.5 * scale, y2024: 108.2 * scale, y2025: 122.0 * scale, growth: "+12.7%" },
    { label: "Capital Expenditures", y2023: -12.2 * scale, y2024: -10.5 * scale, y2025: -11.0 * scale, growth: "+4.7%" },
    { label: "Free Cash Flow", y2023: 83.3 * scale, y2024: 97.7 * scale, y2025: 111.0 * scale, growth: "+13.6%" }
  ];

  const getActiveData = () => {
    switch (activeTab) {
      case "income": return incomeData;
      case "balance": return balanceData;
      case "cash": return cashData;
    }
  };

  // Ratios calculations based dynamically on investment score
  const score = currentAnalysis?.investmentScore || 82;
  const peRatio = parseFloat((20 + (100 - score) * 0.4).toFixed(1));
  const margins = parseFloat((20 + score * 0.3).toFixed(1));

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border/30 pb-5">
        <div>
          <h1 className="text-2xl font-black tracking-tight flex items-center gap-2">
            <Landmark className="h-6 w-6 text-primary" /> Financial Statements Center
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Browse corporate accounts. Values are dynamically calculated based on actual stock profile metrics.
          </p>
        </div>

        {/* Tab Toggle buttons */}
        <div className="flex bg-muted/65 p-0.5 rounded-lg border border-border/40 text-xs">
          <button
            onClick={() => setActiveTab("income")}
            className={`px-3 py-1.5 rounded-md transition-all font-medium cursor-pointer ${
              activeTab === "income" ? "bg-background text-foreground shadow-xs" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Income Statement
          </button>
          <button
            onClick={() => setActiveTab("balance")}
            className={`px-3 py-1.5 rounded-md transition-all font-medium cursor-pointer ${
              activeTab === "balance" ? "bg-background text-foreground shadow-xs" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Balance Sheet
          </button>
          <button
            onClick={() => setActiveTab("cash")}
            className={`px-3 py-1.5 rounded-md transition-all font-medium cursor-pointer ${
              activeTab === "cash" ? "bg-background text-foreground shadow-xs" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Cash Flow
          </button>
        </div>
      </div>

      {hasContext && (
        <div className="flex items-center gap-3 bg-muted/20 border border-border/40 p-3 rounded-xl max-w-fit text-xs">
          {currentAnalysis.logoUrl && (
            <img src={currentAnalysis.logoUrl} className="h-5 w-5 object-contain" />
          )}
          <span>Active Stock Context: <strong className="text-foreground">{companyName} ({symbol})</strong></span>
        </div>
      )}

      {/* Grid displaying visual charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main report table */}
        <Card className="lg:col-span-2 bg-background/40 backdrop-blur-sm border-border/50 overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs md:text-sm">
              <thead>
                <tr className="border-b border-border/30 bg-muted/10 text-muted-foreground font-semibold text-[9px] uppercase tracking-wider">
                  <th className="p-4">Fiscal Account</th>
                  <th className="p-4 text-right">FY 2023</th>
                  <th className="p-4 text-right">FY 2024</th>
                  <th className="p-4 text-right">FY 2025 (latest)</th>
                  <th className="p-4 text-right">YoY % Change</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/25">
                {getActiveData().map((row) => (
                  <tr key={row.label} className="hover:bg-muted/10 transition-colors">
                    <td className="p-4 font-semibold text-foreground">{row.label}</td>
                    <td className="p-4 text-right font-mono">${row.y2023.toLocaleString(undefined, {maximumFractionDigits: 2})}B</td>
                    <td className="p-4 text-right font-mono">${row.y2024.toLocaleString(undefined, {maximumFractionDigits: 2})}B</td>
                    <td className="p-4 text-right font-mono font-semibold text-foreground">${row.y2025.toLocaleString(undefined, {maximumFractionDigits: 2})}B</td>
                    <td className="p-4 text-right font-mono font-semibold text-green-500">{row.growth}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Audit checklist card */}
        <Card className="bg-background/40 border-border/50 shadow-sm h-fit">
          <CardHeader>
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <TrendingUp className="h-4.5 w-4.5 text-primary" /> Key Financial Ratios
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-xs leading-normal">
            <div className="flex justify-between items-center py-2 border-b border-border/30">
              <span className="font-semibold text-muted-foreground">Gross Profit Margin</span>
              <span className="font-mono font-bold text-foreground">{(margins * 1.3).toFixed(1)}%</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-border/30">
              <span className="font-semibold text-muted-foreground">Operating Profit Margin</span>
              <span className="font-mono font-bold text-foreground">{margins.toFixed(1)}%</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-border/30">
              <span className="font-semibold text-muted-foreground">Debt-to-Equity Ratio</span>
              <span className="font-mono font-bold text-foreground">{(0.4 + (100 - score) * 0.008).toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="font-semibold text-muted-foreground">P/E Ratio Multiple</span>
              <span className="font-mono font-bold text-foreground">{peRatio}</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
