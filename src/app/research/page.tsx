"use client";

import React, { useState } from "react";
import { useInvestStore } from "@/store/useInvestStore";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { SearchForm } from "@/components/features/SearchForm";
import { AnalysisResult } from "@/components/dashboard/AnalysisResult";
import { 
  Sparkles, 
  Search, 
  ArrowRight,
  TrendingUp,
  Building2,
  Target,
  BarChart3,
  Globe
} from "lucide-react";

export default function ResearchPage() {
  const { currentAnalysis, analyzeCompany, isLoading } = useInvestStore();
  const router = useRouter();
  const [competitors, setCompetitors] = useState<string>("");

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border/30 pb-5">
        <div>
          <h1 className="text-2xl font-black tracking-tight flex items-center gap-2">
            <Sparkles className="h-6 w-6 text-primary animate-pulse" /> AI Research Workspace
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Conduct institutional-grade analysis, compare peer groups, and audit company risks.
          </p>
        </div>
      </div>

      {!currentAnalysis ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl">
          {/* Search box column */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="bg-background/40 backdrop-blur-sm border-border/50">
              <CardHeader>
                <CardTitle className="text-base font-semibold flex items-center gap-2">
                  <Search className="h-4.5 w-4.5 text-primary" /> Start a New Analysis
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <SearchForm />
                
                <div className="pt-4 border-t border-border/40 space-y-2">
                  <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
                    Peer Comparison (Optional)
                  </label>
                  <Input 
                    type="text" 
                    placeholder="Enter peer tickers separated by commas (e.g. MSFT, GOOGL)"
                    value={competitors}
                    onChange={(e) => setCompetitors(e.target.value)}
                    className="text-xs h-9 rounded-xl border-border/50 bg-muted/20"
                  />
                  <p className="text-[10px] text-muted-foreground">
                    Competitors will be modeled and compared in final generated spreadsheets and reports.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quick tips column */}
          <div className="space-y-6">
            <Card className="bg-muted/10 border-border/50">
              <CardHeader>
                <CardTitle className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                  Workspace Features
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-xs leading-normal">
                <div className="flex gap-3">
                  <div className="p-2 rounded-lg bg-primary/10 text-primary h-fit">
                    <TrendingUp className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Score Breakdown</h4>
                    <p className="text-muted-foreground mt-0.5">Calculates growth, solvency, valuation and sentiment metrics.</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="p-2 rounded-lg bg-primary/10 text-primary h-fit">
                    <Target className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Risk Center</h4>
                    <p className="text-muted-foreground mt-0.5">Scans regulatory disclosures, ESG indexes, and debt structures.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="flex justify-between items-center bg-muted/20 border border-border/40 p-4 rounded-2xl">
            <div className="flex items-center gap-4">
              {currentAnalysis.logoUrl && (
                <img src={currentAnalysis.logoUrl} className="h-10 w-10 object-contain rounded" />
              )}
              <div>
                <h2 className="text-lg font-bold">{currentAnalysis.companyName}</h2>
                <div className="flex items-center gap-2 text-xs text-muted-foreground mt-0.5">
                  <span className="font-mono bg-muted px-1.5 py-0.5 rounded text-[10px] border border-border/60">{currentAnalysis.ticker}</span>
                  <span>•</span>
                  <span>{currentAnalysis.industry}</span>
                  <span>•</span>
                  <span className="flex items-center gap-0.5"><Globe className="h-3 w-3" /> {currentAnalysis.website}</span>
                </div>
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => useInvestStore.setState({ currentAnalysis: null })}
              className="text-xs rounded-xl cursor-pointer"
            >
              Analyze Another Company
            </Button>
          </div>
          
          <AnalysisResult data={currentAnalysis} />
        </div>
      )}
    </div>
  );
}
