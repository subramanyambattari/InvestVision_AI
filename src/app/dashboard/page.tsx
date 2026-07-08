"use client";

import { Footer } from "@/components/layout/Footer";
import { AnalysisResult } from "@/components/dashboard/AnalysisResult";
import { Search, History, Loader2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useInvestStore } from "@/store/useInvestStore";
import { DashboardSkeleton } from "@/components/dashboard/DashboardSkeleton";
import Link from "next/link";

export default function DashboardPage() {
  const { currentAnalysis, isLoading, error } = useInvestStore();

  // Determine UI state dynamically based on global Zustand store
  let uiState: "empty" | "loading" | "error" | "success" = "empty";
  if (isLoading) uiState = "loading";
  else if (error) uiState = "error";
  else if (currentAnalysis) uiState = "success";

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground font-sans selection:bg-primary/30">
      
      {/* Dashboard Top Navigation */}
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md">
        <div className="container flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="font-semibold text-lg tracking-tight hover:text-primary transition-colors">InvestVision</span>
            <span className="rounded-md bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">Pro</span>
          </Link>
          <nav className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="sm" className="hidden sm:flex gap-2">
                <Search className="h-4 w-4" /> New Analysis
              </Button>
            </Link>
            <Link href="/history">
              <Button variant="outline" size="sm" className="gap-2 focus-visible:ring-primary/50 transition-all hover:bg-muted/50">
                <History className="h-4 w-4" /> History
              </Button>
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1 container py-12">
        
        {uiState === "empty" && (
          <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4 animate-in fade-in duration-500">
            <div className="rounded-full bg-muted/50 p-6 mb-6 ring-1 ring-border/50">
              <Search className="h-10 w-10 text-muted-foreground" />
            </div>
            <h2 className="text-2xl font-semibold tracking-tight mb-2">No Analysis Selected</h2>
            <p className="text-muted-foreground max-w-md mx-auto mb-8">
              Search for a company on the home page or select a past report from your history to view the institutional-grade breakdown.
            </p>
            <Link href="/">
              <Button size="lg" className="rounded-full px-8 focus-visible:ring-primary/50 transition-all active:scale-95">Start Researching</Button>
            </Link>
          </div>
        )}

        {uiState === "loading" && <DashboardSkeleton />}

        {uiState === "error" && (
          <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4 animate-in fade-in duration-500">
            <div className="rounded-full bg-destructive/10 p-6 mb-6 ring-1 ring-destructive/20">
              <AlertCircle className="h-10 w-10 text-destructive" />
            </div>
            <h2 className="text-2xl font-semibold tracking-tight mb-2">Analysis Failed</h2>
            <p className="text-muted-foreground max-w-md mx-auto mb-8">
              {error}
            </p>
            <Link href="/">
              <Button variant="outline" size="lg" className="rounded-full px-8">Try Again</Button>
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
