"use client";

import React, { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { 
  ShieldAlert, 
  Search, 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle,
  ArrowRight,
  HelpCircle
} from "lucide-react";

export default function RiskPage() {
  const [searchTerm, setSearchTerm] = useState("");
  
  const riskCategories = [
    { name: "Financial Risk", value: 35, level: "LOW", color: "bg-emerald-500", text: "Measures cash adequacy, cash flows, assets liqudity levels, and revenue ratios." },
    { name: "Debt Structure Risk", value: 62, level: "MODERATE", color: "bg-amber-500", text: "Analyzes liabilities, leverage ratios, debt-to-equity formulas, and interest limits." },
    { name: "Market Volatility Risk", value: 78, level: "HIGH", color: "bg-rose-500", text: "Assesses historic beta, market corrections, sector sensitivity, and trade liquidity." },
    { name: "Regulatory Disclosures Risk", value: 45, level: "MODERATE", color: "bg-amber-500", text: "Monitors SEC audits, pending lawsuits, tariff exposure, and geopolitical controls." },
    { name: "ESG Ratios Compliance", value: 20, level: "LOW", color: "bg-emerald-500", text: "Evaluates carbon footprints, diversity boards, wage standards, and management records." }
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border/30 pb-5">
        <div>
          <h1 className="text-2xl font-black tracking-tight flex items-center gap-2">
            <ShieldAlert className="h-6 w-6 text-primary" /> Risk Analysis Center
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Conduct multi-vector audits across five primary asset vulnerability categories.
          </p>
        </div>
      </div>

      {/* Grid containing categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Vulnerability Indicators</h2>
          {riskCategories.map((c) => (
            <Card key={c.name} className="bg-background/40 border-border/50 shadow-sm">
              <CardContent className="p-4 space-y-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-foreground">{c.name}</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    c.level === "LOW" ? "bg-emerald-500/10 text-emerald-500" :
                    c.level === "MODERATE" ? "bg-amber-500/10 text-amber-500" :
                    "bg-rose-500/10 text-rose-500"
                  }`}>{c.level} ({c.value}%)</span>
                </div>
                
                {/* Horizontal progress bar */}
                <div className="w-full h-2 rounded-full bg-muted overflow-hidden">
                  <div className={`h-full ${c.color}`} style={{ width: `${c.value}%` }} />
                </div>

                <p className="text-[10px] text-muted-foreground leading-relaxed">
                  {c.text}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Audit Details Panel */}
        <div className="space-y-6">
          <Card className="bg-background/40 border-border/50 shadow-sm h-full">
            <CardHeader>
              <CardTitle className="text-sm font-semibold flex items-center gap-2">
                <AlertTriangle className="h-4.5 w-4.5 text-primary" /> Active System Audit Signals
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-xs">
              <div className="p-3.5 rounded-xl border border-border/40 bg-rose-500/[0.02] border-rose-500/20 space-y-1">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-rose-500 text-[10px] uppercase">High Alert</span>
                  <span className="text-[10px] text-muted-foreground">TSLA</span>
                </div>
                <p className="font-semibold">Investigation Alert Open</p>
                <p className="text-[10px] text-muted-foreground mt-0.5">Automated news scanning detected regulatory safety investigations from federal transport agencies.</p>
              </div>

              <div className="p-3.5 rounded-xl border border-border/40 bg-amber-500/[0.02] border-amber-500/20 space-y-1">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-amber-500 text-[10px] uppercase">Moderate Alert</span>
                  <span className="text-[10px] text-muted-foreground">NVDA</span>
                </div>
                <p className="font-semibold">High P/E Multiples Checked</p>
                <p className="text-[10px] text-muted-foreground mt-0.5">The current trailing multiple of 64.1 represents a pricing premium. Volatility risk remains elevated.</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
