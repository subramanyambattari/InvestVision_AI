"use client";

import React, { useEffect, useState } from "react";
import { useInvestStore } from "@/store/useInvestStore";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useRouter } from "next/navigation";
import { 
  Building2, 
  TrendingUp, 
  TrendingDown, 
  ShieldAlert, 
  BarChart3, 
  ArrowRight,
  Star,
  Activity,
  Award,
  AlertTriangle
} from "lucide-react";

export default function DashboardPage() {
  const { history, fetchHistory, setCurrentAnalysis, preferences } = useInvestStore();
  const router = useRouter();
  const [movers] = useState([
    { symbol: "NVDA", price: 122.50, change: 4.80, status: "UP" },
    { symbol: "AAPL", price: 189.30, change: 1.25, status: "UP" },
    { symbol: "TSLA", price: 242.80, change: -2.40, status: "DOWN" },
    { symbol: "INTC", price: 34.20, change: -0.85, status: "DOWN" }
  ]);

  useEffect(() => {
    fetchHistory();
  }, [fetchHistory]);

  // Derived metrics from Neon Postgres dynamic history
  const totalAnalyzed = history.length;
  const avgScore = totalAnalyzed > 0 
    ? Math.round(history.reduce((acc, curr) => acc + curr.investmentScore, 0) / totalAnalyzed) 
    : 0;
  const buyRecommendations = history.filter(h => h.recommendation === "INVEST" || h.recommendation === "BUY").length;

  const multiplier = preferences?.riskSensitivity === "Low" ? 0.6 : preferences?.riskSensitivity === "High" ? 1.4 : 1.0;
  const riskAlerts = Math.round(history.reduce((acc, curr) => acc + (curr.risks?.length || 0), 0) * multiplier);

  const handleAnalysisClick = (analysis: any) => {
    setCurrentAnalysis(analysis);
    router.push("/research");
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border/30 pb-5">
        <div>
          <h1 className="text-2xl font-black tracking-tight flex items-center gap-2">
            <Activity className="h-6 w-6 text-primary" /> Executive Cockpit (V2)
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Aggregate portfolio audits, sector heatmap distributions, and real-time market movers.
          </p>
        </div>
      </div>

      {/* 1. Top Metrics Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-background/40 border-border/50 shadow-sm relative overflow-hidden">
          <CardContent className="p-5 flex items-center justify-between">
            <div>
              <p className="text-[10px] uppercase font-bold text-muted-foreground">Scans Completed</p>
              <p className="text-2xl font-black mt-1 font-mono">{totalAnalyzed}</p>
              <span className="text-[9px] text-muted-foreground mt-1 block">Active Neon reports cached</span>
            </div>
            <div className="p-3 rounded-xl bg-primary/5 text-primary"><Building2 className="h-5 w-5" /></div>
          </CardContent>
        </Card>

        <Card className="bg-background/40 border-border/50 shadow-sm relative overflow-hidden">
          <CardContent className="p-5 flex items-center justify-between">
            <div>
              <p className="text-[10px] uppercase font-bold text-muted-foreground">Average score</p>
              <p className="text-2xl font-black mt-1 font-mono text-primary">{avgScore}/100</p>
              <span className="text-[9px] text-muted-foreground mt-1 block">Weighted system health index</span>
            </div>
            <div className="p-3 rounded-xl bg-primary/5 text-primary"><Award className="h-5 w-5" /></div>
          </CardContent>
        </Card>

        <Card className="bg-background/40 border-border/50 shadow-sm relative overflow-hidden">
          <CardContent className="p-5 flex items-center justify-between">
            <div>
              <p className="text-[10px] uppercase font-bold text-muted-foreground">Buy signals</p>
              <p className="text-2xl font-black mt-1 font-mono text-green-500">{buyRecommendations}</p>
              <span className="text-[9px] text-muted-foreground mt-1 block">Analyst BUY alerts triggered</span>
            </div>
            <div className="p-3 rounded-xl bg-green-500/5 text-green-500"><TrendingUp className="h-5 w-5" /></div>
          </CardContent>
        </Card>

        <Card className="bg-background/40 border-border/50 shadow-sm relative overflow-hidden">
          <CardContent className="p-5 flex items-center justify-between">
            <div>
              <p className="text-[10px] uppercase font-bold text-muted-foreground">Risk audit alerts</p>
              <p className="text-2xl font-black mt-1 font-mono text-red-500">{riskAlerts}</p>
              <span className="text-[9px] text-muted-foreground mt-1 block">Active warning disclosures</span>
            </div>
            <div className="p-3 rounded-xl bg-red-500/5 text-red-500"><ShieldAlert className="h-5 w-5" /></div>
          </CardContent>
        </Card>
      </div>

      {/* 2. Secondary cockpit sections */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Col 1: Recent Scans History (Takes 2/3 cols) */}
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Recent Stock Analyses</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {history.slice(0, 4).map((h) => (
              <Card 
                key={h.id}
                onClick={() => handleAnalysisClick(h)}
                className="cursor-pointer hover:bg-muted/30 border-border/40 hover:border-primary/20 transition-all duration-300 group"
              >
                <CardContent className="p-5 flex justify-between items-start">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded border border-border/60">{h.ticker || "ST"}</span>
                      <h4 className="font-bold text-foreground text-sm truncate max-w-[120px]">{h.companyName}</h4>
                    </div>
                    <p className="text-[10px] text-muted-foreground">Score: {h.investmentScore}/100 • Verdict: {h.recommendation}</p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all mt-1" />
                </CardContent>
              </Card>
            ))}
            {history.length === 0 && (
              <Card className="col-span-2 border-dashed border-border/50 py-10 text-center">
                <CardContent className="text-xs text-muted-foreground">
                  No saved analyses found. Type a stock symbol in the header search bar above to begin.
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        {/* Col 2: Market Movers and Heatmap Indicators */}
        <div className="space-y-6">
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">Market Movers</h2>
            <Card className="bg-background/40 backdrop-blur-sm border-border/50 shadow-sm overflow-hidden">
              <CardContent className="p-0">
                <div className="divide-y divide-border/25">
                  {movers.map((mover) => (
                    <div key={mover.symbol} className="p-3.5 flex justify-between items-center text-xs">
                      <div>
                        <p className="font-bold text-foreground">{mover.symbol}</p>
                        <p className="text-[10px] text-muted-foreground font-mono">${mover.price.toFixed(2)}</p>
                      </div>
                      
                      <span className={`font-semibold flex items-center gap-0.5 ${mover.status === "UP" ? "text-green-500" : "text-red-500"}`}>
                        {mover.status === "UP" ? <TrendingUp className="h-3.5 w-3.5" /> : <TrendingDown className="h-3.5 w-3.5" />}
                        {mover.status === "UP" ? "+" : ""}{mover.change}%
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* 3. Heatmap Sector Distribution */}
      <div className="space-y-4">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Valuation Sector Heatmap</h2>
        <Card className="bg-background/40 border-border/50 p-6 shadow-sm">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3 text-center">
            <div className="p-4 rounded-xl border border-emerald-500/10 bg-emerald-500/[0.02]">
              <p className="text-[10px] font-bold text-emerald-500 uppercase">Technology</p>
              <p className="text-lg font-black mt-1 text-foreground">Premium</p>
            </div>
            <div className="p-4 rounded-xl border border-amber-500/10 bg-amber-500/[0.02]">
              <p className="text-[10px] font-bold text-amber-500 uppercase">Energy</p>
              <p className="text-lg font-black mt-1 text-foreground">Hold</p>
            </div>
            <div className="p-4 rounded-xl border border-emerald-500/10 bg-emerald-500/[0.02]">
              <p className="text-[10px] font-bold text-emerald-500 uppercase">Healthcare</p>
              <p className="text-lg font-black mt-1 text-foreground">Buy</p>
            </div>
            <div className="p-4 rounded-xl border border-rose-500/10 bg-rose-500/[0.02]">
              <p className="text-[10px] font-bold text-rose-500 uppercase">Real Estate</p>
              <p className="text-lg font-black mt-1 text-foreground">Avoid</p>
            </div>
            <div className="p-4 rounded-xl border border-emerald-500/10 bg-emerald-500/[0.02]">
              <p className="text-[10px] font-bold text-emerald-500 uppercase">Financials</p>
              <p className="text-lg font-black mt-1 text-foreground">Buy</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
