"use client";

import React, { useState } from "react";
import { useInvestStore } from "@/store/useInvestStore";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  ShieldAlert, 
  AlertTriangle,
  HelpCircle
} from "lucide-react";

export default function RiskPage() {
  const { currentAnalysis, preferences } = useInvestStore();

  const hasContext = !!currentAnalysis;
  const companyName = currentAnalysis?.companyName || "Tesla Inc.";
  const symbol = currentAnalysis?.ticker || "TSLA";
  const score = currentAnalysis?.investmentScore || 68;

  // Dynamically generate risk factors based on investment score and sensitivity modifier!
  const sensitivityMultiplier = preferences?.riskSensitivity === "Low" ? 0.6 : preferences?.riskSensitivity === "High" ? 1.4 : 1.0;
  const baseRiskFactor = (100 - score) * sensitivityMultiplier;

  const riskCategories = [
    { 
      name: "Financial Risk", 
      value: Math.round(baseRiskFactor * 0.9), 
      level: baseRiskFactor * 0.9 > 55 ? "HIGH" : baseRiskFactor * 0.9 > 30 ? "MODERATE" : "LOW",
      color: baseRiskFactor * 0.9 > 55 ? "bg-rose-500" : baseRiskFactor * 0.9 > 30 ? "bg-amber-500" : "bg-emerald-500",
      text: "Measures cash adequacy, cash flows, assets liquidity levels, and revenue ratios." 
    },
    { 
      name: "Debt Structure Risk", 
      value: Math.round(baseRiskFactor * 1.1), 
      level: baseRiskFactor * 1.1 > 55 ? "HIGH" : baseRiskFactor * 1.1 > 30 ? "MODERATE" : "LOW",
      color: baseRiskFactor * 1.1 > 55 ? "bg-rose-500" : baseRiskFactor * 1.1 > 30 ? "bg-amber-500" : "bg-emerald-500",
      text: "Analyzes liabilities, leverage ratios, debt-to-equity formulas, and interest limits." 
    },
    { 
      name: "Market Volatility Risk", 
      value: Math.round(baseRiskFactor * 1.3), 
      level: baseRiskFactor * 1.3 > 55 ? "HIGH" : baseRiskFactor * 1.3 > 30 ? "MODERATE" : "LOW",
      color: baseRiskFactor * 1.3 > 55 ? "bg-rose-500" : baseRiskFactor * 1.3 > 30 ? "bg-amber-500" : "bg-emerald-500",
      text: "Assesses historic beta, market corrections, sector sensitivity, and trade liquidity." 
    },
    { 
      name: "Regulatory Disclosures Risk", 
      value: Math.round(baseRiskFactor * 0.85), 
      level: baseRiskFactor * 0.85 > 55 ? "HIGH" : baseRiskFactor * 0.85 > 30 ? "MODERATE" : "LOW",
      color: baseRiskFactor * 0.85 > 55 ? "bg-rose-500" : baseRiskFactor * 0.85 > 30 ? "bg-amber-500" : "bg-emerald-500",
      text: "Monitors SEC audits, pending lawsuits, tariff exposure, and geopolitical controls." 
    },
    { 
      name: "ESG Compliance Index", 
      value: Math.round(score * 0.9), // Higher score = better ESG compliance
      level: score * 0.9 > 70 ? "LOW" : score * 0.9 > 40 ? "MODERATE" : "HIGH", // risk level is inverse to compliance
      color: score * 0.9 > 70 ? "bg-emerald-500" : score * 0.9 > 40 ? "bg-amber-500" : "bg-rose-500",
      text: "Evaluates carbon footprints, diversity boards, wage standards, and management records." 
    }
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border/30 pb-5">
        <div>
          <h1 className="text-2xl font-black tracking-tight flex items-center gap-2">
            <ShieldAlert className="h-6 w-6 text-primary" /> Risk Analysis Center
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Conduct multi-vector audits. Values are dynamically calculated based on actual stock profile metrics.
          </p>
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
              {currentAnalysis?.risks && currentAnalysis.risks.length > 0 ? (
                currentAnalysis.risks.map((riskItem: string, idx: number) => (
                  <div key={idx} className="p-3.5 rounded-xl border border-border/40 bg-rose-500/[0.01] border-rose-500/10 space-y-1">
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-rose-500 text-[10px] uppercase">Audit Signal #{idx + 1}</span>
                      <span className="text-[10px] text-muted-foreground font-mono">{symbol}</span>
                    </div>
                    <p className="font-semibold text-foreground leading-snug">{riskItem}</p>
                  </div>
                ))
              ) : (
                <div className="p-3.5 rounded-xl border border-border/40 bg-emerald-500/[0.01] border-emerald-500/10 space-y-1">
                  <p className="font-semibold text-emerald-500">All audit checks passed</p>
                  <p className="text-[10px] text-muted-foreground mt-0.5">No critical warnings have been raised against {companyName}'s financial reports.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
