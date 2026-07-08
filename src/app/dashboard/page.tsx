"use client";

import { Footer } from "@/components/layout/Footer";
import { AnalysisResult } from "@/components/dashboard/AnalysisResult";
import { Search, History, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useInvestStore } from "@/store/useInvestStore";
import { DashboardSkeleton } from "@/components/dashboard/DashboardSkeleton";
import Link from "next/link";
import { useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, TrendingUp } from "lucide-react";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const { currentAnalysis, isLoading, error, history, fetchHistory, analyzeCompany } = useInvestStore();
  const router = useRouter();

  useEffect(() => {
    fetchHistory();
  }, [fetchHistory]);

  // Determine UI state dynamically based on global Zustand store
  let uiState: "empty" | "loading" | "error" | "success" = "empty";
  if (isLoading) uiState = "loading";
  else if (error) uiState = "error";
  else if (currentAnalysis) uiState = "success";

  const suggestedCompanies = [
    { name: "Apple Inc.", ticker: "AAPL" },
    { name: "Tesla Inc.", ticker: "TSLA" },
    { name: "NVIDIA Corp.", ticker: "NVDA" },
  ];

  return (
    <div className="flex-1 flex flex-col bg-background text-foreground">
      <main className="flex-1 container py-12 px-4 md:px-8">
        
        {uiState === "empty" && (
          <div className="max-w-4xl mx-auto space-y-12 animate-in fade-in duration-500">
            {/* Standard Warning Icon Banner */}
            <div className="text-center py-12 border border-dashed border-border/40 rounded-2xl bg-muted/10">
              <Search className="h-10 w-10 text-muted-foreground mx-auto mb-4" />
              <h2 className="text-2xl font-bold tracking-tight mb-2">Research Dashboard</h2>
              <p className="text-muted-foreground max-w-md mx-auto text-sm">
                No active investment analysis is loaded. Run a new scan from the homepage or pick a starting point below.
              </p>
            </div>

            {/* Suggested Shortcuts */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                <TrendingUp className="h-4 w-4" /> Suggested Quick Scans
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {suggestedCompanies.map((c) => (
                  <Card 
                    key={c.ticker}
                    onClick={() => analyzeCompany(c.name, router)}
                    className="cursor-pointer hover:bg-muted/30 border-border/40 hover:border-primary/20 transition-all duration-300 group"
                  >
                    <CardContent className="p-5 flex items-center justify-between">
                      <div>
                        <h4 className="font-semibold text-foreground text-sm">{c.name}</h4>
                        <p className="text-xs text-muted-foreground">{c.ticker}</p>
                      </div>
                      <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Recent Scans (Historical Shortcuts) */}
            {history.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                  <History className="h-4 w-4" /> Recent Analyses
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {history.slice(0, 4).map((h) => (
                    <Card 
                      key={h.id}
                      onClick={() => useInvestStore.setState({ currentAnalysis: h })}
                      className="cursor-pointer hover:bg-muted/30 border-border/40 hover:border-primary/20 transition-all duration-300 group"
                    >
                      <CardContent className="p-5 flex items-center justify-between">
                        <div>
                          <h4 className="font-semibold text-foreground text-sm">{h.companyName}</h4>
                          <p className="text-xs text-muted-foreground">Score: {h.investmentScore}/100 • Recommendation: {h.recommendation}</p>
                        </div>
                        <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {uiState === "loading" && <DashboardSkeleton />}

        {uiState === "error" && (
          <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4 animate-in fade-in duration-500">
            <div className="rounded-full bg-destructive/10 p-6 mb-6 ring-1 ring-destructive/20">
              <AlertCircle className="h-10 w-10 text-destructive" />
            </div>
            <h2 className="text-2xl font-bold tracking-tight mb-2">Analysis Failed</h2>
            <p className="text-muted-foreground max-w-md mx-auto mb-8 text-sm leading-relaxed">
              {error}
            </p>
            <Link href="/">
              <Button size="lg" className="rounded-xl px-8 bg-primary hover:bg-primary/95 text-primary-foreground font-semibold active:scale-[0.98] transition-all cursor-pointer">
                Try Again
              </Button>
            </Link>
          </div>
        )}

        {uiState === "success" && (
          <AnalysisResult data={currentAnalysis} />
        )}

      </main>
      <Footer />
    </div>
  );
}
