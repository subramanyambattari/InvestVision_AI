"use client";

import React, { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { 
  Landmark, 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Percent, 
  PieChart 
} from "lucide-react";

export default function FinancialsPage() {
  const [activeTab, setActiveTab] = useState<"income" | "balance" | "cash">("income");

  const incomeData = [
    { label: "Total Revenue", y2023: 385.7, y2024: 391.0, y2025: 410.2, growth: "+4.9%" },
    { label: "Cost of Revenue", y2023: 214.1, y2024: 210.8, y2025: 220.5, growth: "+4.6%" },
    { label: "Gross Profit", y2023: 171.6, y2024: 180.2, y2025: 189.7, growth: "+5.2%" },
    { label: "Operating Expenses", y2023: 54.8, y2024: 56.2, y2025: 58.0, growth: "+3.2%" },
    { label: "Net Income (Profit)", y2023: 97.0, y2024: 100.4, y2025: 105.8, growth: "+5.3%" }
  ];

  const balanceData = [
    { label: "Total Current Assets", y2023: 143.6, y2024: 158.9, y2025: 165.2, growth: "+3.9%" },
    { label: "Long-term Investments", y2023: 210.2, y2024: 220.5, y2025: 232.0, growth: "+5.2%" },
    { label: "Total Assets", y2023: 353.8, y2024: 379.4, y2025: 397.2, growth: "+4.6%" },
    { label: "Current Liabilities", y2023: 125.0, y2024: 134.1, y2025: 138.5, growth: "+3.2%" },
    { label: "Long-term Debt", y2023: 95.0, y2024: 101.2, y2025: 98.0, growth: "-3.1%" },
    { label: "Total Liabilities", y2023: 220.0, y2024: 235.3, y2025: 236.5, growth: "+0.5%" }
  ];

  const cashData = [
    { label: "Operating Cash Flow", y2023: 110.5, y2024: 116.2, y2025: 122.0, growth: "+4.9%" },
    { label: "Capital Expenditures", y2023: -10.2, y2024: -9.5, y2025: -11.0, growth: "+15.7%" },
    { label: "Free Cash Flow", y2023: 100.3, y2024: 106.7, y2025: 111.0, growth: "+4.0%" }
  ];

  const getActiveData = () => {
    switch (activeTab) {
      case "income": return incomeData;
      case "balance": return balanceData;
      case "cash": return cashData;
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border/30 pb-5">
        <div>
          <h1 className="text-2xl font-black tracking-tight flex items-center gap-2">
            <Landmark className="h-6 w-6 text-primary" /> Financial Statements Center
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Audit historical balance sheets, cash flows, and income performance metrics.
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

      {/* Grid displaying visual charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main report table */}
        <Card className="lg:col-span-2 bg-background/40 backdrop-blur-sm border-border/50 overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs md:text-sm">
              <thead>
                <tr className="border-b border-border/30 bg-muted/10 text-muted-foreground font-semibold text-[9px] uppercase tracking-wider">
                  <th className="p-4">Fiscal Account (Values in $B)</th>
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
                    <td className="p-4 text-right font-mono">${row.y2023.toFixed(1)}B</td>
                    <td className="p-4 text-right font-mono">${row.y2024.toFixed(1)}B</td>
                    <td className="p-4 text-right font-mono font-semibold text-foreground">${row.y2025.toFixed(1)}B</td>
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
              <span className="font-mono font-bold text-foreground">46.2%</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-border/30">
              <span className="font-semibold text-muted-foreground">Operating Profit Margin</span>
              <span className="font-mono font-bold text-foreground">32.1%</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-border/30">
              <span className="font-semibold text-muted-foreground">Debt-to-Equity Ratio</span>
              <span className="font-mono font-bold text-foreground">0.74</span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="font-semibold text-muted-foreground">Quick Asset Ratio</span>
              <span className="font-mono font-bold text-foreground">1.19</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
