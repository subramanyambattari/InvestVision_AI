import { HistoryClient } from "@/components/history/HistoryClient";
import { Footer } from "@/components/layout/Footer";
import { History, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function HistoryPage() {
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
            <Button variant="outline" size="sm" className="gap-2 bg-muted/50">
              <History className="h-4 w-4" /> History
            </Button>
          </nav>
        </div>
      </header>

      <main className="flex-1 container py-8 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <h1 className="text-4xl font-bold tracking-tight mb-2">Analysis History</h1>
            <p className="text-muted-foreground text-lg">
              Review and manage your past AI investment reports.
            </p>
          </div>
        </div>

        <HistoryClient />
      </main>
      
      <Footer />
    </div>
  );
}
