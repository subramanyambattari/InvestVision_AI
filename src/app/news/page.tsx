"use client";

import React, { useState } from "react";
import { useInvestStore } from "@/store/useInvestStore";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  Newspaper, 
  Search, 
  TrendingUp, 
  TrendingDown, 
  Minus,
  Sparkles
} from "lucide-react";

interface NewsItem {
  id: string;
  headline: string;
  source: string;
  summary: string;
  sentiment: "BULLISH" | "BEARISH" | "NEUTRAL";
  score: number;
  impact: "HIGH" | "MEDIUM" | "LOW";
  time: string;
}

export default function NewsPage() {
  const { currentAnalysis } = useInvestStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<"ALL" | "BULLISH" | "BEARISH" | "NEUTRAL">("ALL");

  const fallbackNews: NewsItem[] = [
    { id: "1", headline: "NVIDIA announces next-generation chip architecture with 2x AI throughput", source: "Bloomberg Tech", summary: "The new architecture will hit the market by early next year, promising massive performance jumps for large language models.", sentiment: "BULLISH", score: 92, impact: "HIGH", time: "10 mins ago" },
    { id: "2", headline: "Federal Reserve signals steady rates amid slightly rising consumer expenditure", source: "Wall Street Journal", summary: "Chairperson notes that while economic growth remains strong, inflation indices prevent urgent interest rate cuts.", sentiment: "NEUTRAL", score: 50, impact: "MEDIUM", time: "1 hr ago" },
    { id: "3", headline: "Tesla faces investigation over autopilot software performance safety concerns", source: "Reuters Business", summary: "Federal regulators have opened a probe following reports of sudden deceleration on highways, adding downward pressure on stock.", sentiment: "BEARISH", score: 25, impact: "HIGH", time: "3 hrs ago" },
    { id: "4", headline: "Apple expands global supply chain footprint to India and Vietnam", source: "Financial Times", summary: "The tech giant continues diversification to lower geopolitical dependencies, improving long term operations margins.", sentiment: "BULLISH", score: 80, impact: "MEDIUM", time: "6 hrs ago" }
  ];

  // Dynamic news feed filtering
  const filteredNews = fallbackNews.filter((item) => {
    const matchesFilter = activeFilter === "ALL" || item.sentiment === activeFilter;
    const matchesSearch = item.headline.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.summary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getSentimentBadge = (sentiment: "BULLISH" | "BEARISH" | "NEUTRAL", score: number) => {
    switch (sentiment) {
      case "BULLISH":
        return (
          <div className="flex items-center gap-1.5 bg-green-500/10 border border-green-500/20 px-2 py-0.5 rounded text-[10px] text-green-500 font-bold">
            <TrendingUp className="h-3 w-3" /> Bullish ({score})
          </div>
        );
      case "BEARISH":
        return (
          <div className="flex items-center gap-1.5 bg-red-500/10 border border-red-500/20 px-2 py-0.5 rounded text-[10px] text-red-500 font-bold">
            <TrendingDown className="h-3 w-3" /> Bearish ({score})
          </div>
        );
      case "NEUTRAL":
        return (
          <div className="flex items-center gap-1.5 bg-muted border border-border px-2 py-0.5 rounded text-[10px] text-muted-foreground font-bold">
            <Minus className="h-3 w-3" /> Neutral ({score})
          </div>
        );
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border/30 pb-5">
        <div>
          <h1 className="text-2xl font-black tracking-tight flex items-center gap-2">
            <Newspaper className="h-6 w-6 text-primary animate-pulse" /> News Intelligence Center
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Real-time feed audit with integrated sentiment indexing and corporate impact markers.
          </p>
        </div>
      </div>

      {/* Dynamic Context Card if a stock analysis is active */}
      {currentAnalysis && (
        <Card className="bg-primary/[0.02] border-primary/20 backdrop-blur-sm shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 p-6 opacity-[0.03] pointer-events-none">
            <Sparkles className="h-36 w-36 text-primary" />
          </div>
          <CardHeader>
            <CardTitle className="text-sm font-semibold flex items-center gap-2 text-primary">
              <Sparkles className="h-4.5 w-4.5 animate-pulse" /> Live Analysis Summary: {currentAnalysis.companyName}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-xs">
            <p className="text-foreground leading-relaxed italic">
              "{currentAnalysis.latestNewsSummary || currentAnalysis.newsSummary}"
            </p>
            <div className="pt-2 flex gap-3 text-[10px] text-muted-foreground items-center">
              <span>Sentiment Index: <strong className="text-primary">{currentAnalysis.investmentScore}/100</strong></span>
              <span>•</span>
              <span>Context Ticker: <strong className="text-foreground">{currentAnalysis.ticker}</strong></span>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Filter and search bar */}
      <Card className="bg-background/40 backdrop-blur-sm border-border/50 shadow-sm">
        <CardContent className="p-5 flex flex-wrap gap-4 items-center justify-between">
          <div className="flex bg-muted/65 p-0.5 rounded-lg border border-border/40 text-xs">
            {(["ALL", "BULLISH", "BEARISH", "NEUTRAL"] as const).map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`px-3 py-1.5 rounded-md transition-all font-medium cursor-pointer ${
                  activeFilter === f 
                    ? "bg-background text-foreground shadow-xs" 
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {f === "ALL" ? "All News" : f}
              </button>
            ))}
          </div>

          <div className="w-full md:w-72 relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search news feeds..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="text-xs pl-9 h-9 rounded-xl border-border/50 bg-muted/20"
            />
          </div>
        </CardContent>
      </Card>

      {/* News list */}
      <div className="space-y-4">
        {filteredNews.map((item) => (
          <Card key={item.id} className="bg-background/40 backdrop-blur-sm border-border/50 hover:border-primary/20 transition-all shadow-sm">
            <CardContent className="p-5 space-y-3">
              <div className="flex justify-between gap-4 items-start flex-wrap">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[10px] text-muted-foreground font-mono">{item.source}</span>
                    <span>•</span>
                    <span className="text-[10px] text-muted-foreground font-mono">{item.time}</span>
                    <span>•</span>
                    <Badge variant="outline" className={`text-[8px] px-1.5 ${
                      item.impact === "HIGH" ? "border-red-500/20 text-red-400 bg-red-500/[0.02]" : "border-border text-muted-foreground"
                    }`}>
                      {item.impact} IMPACT
                    </Badge>
                  </div>
                  <h3 className="font-bold text-sm md:text-base text-foreground leading-snug">
                    {item.headline}
                  </h3>
                </div>
                
                {getSentimentBadge(item.sentiment, item.score)}
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {item.summary}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
