"use client";

import { motion } from "framer-motion";
import { 
  Building2, Activity, Target, AlertTriangle, 
  ThumbsUp, ThumbsDown, Zap, ShieldAlert,
  Newspaper, TrendingUp, BarChart3, UserCircle, Globe, Landmark, MapPin
} from "lucide-react";
import { MetricCard } from "./MetricCard";
import { ListCard } from "./ListCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

// In the future, this will be imported from a shared types file
type DummyAnalysisData = any;

export function AnalysisResult({ data }: { data: any }) {
  if (!data) return null;

  const isInvest = data.recommendation === "INVEST";

  return (
    <div className="space-y-8 w-full max-w-7xl mx-auto p-4 md:p-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      
      {/* 1. Header & KPI Banner (Full-Width) */}
      <Card className="overflow-hidden bg-background/50 backdrop-blur-xl border-border/50 shadow-md">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-primary/5 pointer-events-none" />
        <CardContent className="p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative">
          
          {/* Logo + Company Information */}
          <div className="flex items-start md:items-center gap-4 flex-1">
            {data.logoUrl && (
              <div className="h-16 w-16 md:h-20 md:w-20 rounded-2xl overflow-hidden bg-white border border-border flex items-center justify-center p-2 flex-shrink-0 shadow-sm">
                <img 
                  src={data.logoUrl} 
                  alt={`${data.companyName} Logo`}
                  className="max-h-full max-w-full object-contain"
                  onError={(e) => {
                    // Fallback if logo is missing/fails
                    e.currentTarget.style.display = "none";
                  }}
                />
              </div>
            )}
            
            <div className="space-y-1.5 flex-1 min-w-0">
              <div className="flex items-center gap-3 flex-wrap">
                <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight text-foreground truncate">{data.companyName}</h2>
                {data.ticker && (
                  <Badge variant="outline" className="text-xs px-2.5 py-0.5 bg-muted/50 border-primary/20">
                    {data.ticker}
                  </Badge>
                )}
                {data.price && (
                  <Badge className="bg-primary/10 text-primary border-primary/20 text-sm font-bold">
                    ${data.price.toFixed(2)}
                  </Badge>
                )}
              </div>
              
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs md:text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <Building2 className="h-4 w-4" /> {data.industry}
                </span>
                <span className="flex items-center gap-1.5">
                  <Landmark className="h-4 w-4" /> {data.exchange}
                </span>
                <span className="flex items-center gap-1.5">
                  <MapPin className="h-4 w-4" /> {data.country}
                </span>
                {data.website && (
                  <a 
                    href={data.website} 
                    target="_blank" 
                    rel="noreferrer" 
                    className="flex items-center gap-1.5 text-primary hover:underline"
                  >
                    <Globe className="h-4 w-4" /> Website
                  </a>
                )}
              </div>
              
              <p className="text-xs text-muted-foreground/80">
                Market Cap: <span className="font-semibold">{data.marketCap ? `$${(data.marketCap / 1000).toFixed(2)}B` : "N/A"}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="text-left md:text-right">
              <p className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">Investment Score</p>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="text-4xl md:text-5xl font-black text-primary">{data.investmentScore}</span>
                <span className="text-muted-foreground text-sm">/100</span>
              </div>
            </div>
            <div className="h-12 w-[1px] bg-border/40 hidden md:block" />
            <div>
              <p className="text-xs uppercase tracking-widest text-muted-foreground font-semibold mb-1">AI Confidence</p>
              <div className="flex items-center gap-2">
                <span className="text-lg font-bold text-foreground">{data.confidence}%</span>
                <div className="w-16 bg-muted h-2 rounded-full overflow-hidden">
                  <div className="bg-primary h-full rounded-full" style={{ width: `${data.confidence}%` }} />
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Intro Block: Business Summary */}
      <Card className="bg-background/40 backdrop-blur-sm border-border/50 shadow-sm">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
            <Building2 className="h-4 w-4 text-primary" /> Core Business Model
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-foreground/90 leading-relaxed text-sm md:text-base">
            {data.summary}
          </p>
        </CardContent>
      </Card>

      {/* 2. SWOT & Recommendation Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* SWOT Grid (Takes 2/3 cols) */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-1">SWOT Profile</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <ListCard title="Strengths" items={data.strengths} icon={Zap} iconColor="text-green-500" delay={0.2} />
            <ListCard title="Weaknesses" items={data.weaknesses} icon={AlertTriangle} iconColor="text-orange-500" delay={0.3} />
            <ListCard title="Opportunities" items={data.opportunities} icon={TrendingUp} iconColor="text-blue-500" delay={0.4} />
            <ListCard title="Threats" items={data.threats} icon={ShieldAlert} iconColor="text-red-500" delay={0.5} />
          </div>
        </div>

        {/* AI Advisory / Recommendation (Takes 1/3 col) */}
        <div className="flex flex-col h-full justify-between">
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">AI Advisory</h3>
            <Card className={`relative overflow-hidden h-full border ${isInvest ? "bg-green-500/5 border-green-500/20" : "bg-red-500/5 border-red-500/20"}`}>
              <CardContent className="p-6 flex flex-col items-center justify-center text-center h-full min-h-[300px]">
                <div className={`p-4 rounded-full mb-6 ${isInvest ? "bg-green-500/10 text-green-500" : "bg-red-500/10 text-red-500"}`}>
                  {isInvest ? <ThumbsUp className="h-10 w-10 animate-bounce" /> : <ThumbsDown className="h-10 w-10" />}
                </div>
                <h4 className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Final Recommendation</h4>
                <p className={`text-4xl font-black mt-2 tracking-tight ${isInvest ? "text-green-400" : "text-red-400"}`}>
                  {data.recommendation}
                </p>
                <p className="text-xs text-muted-foreground mt-4 max-w-xs leading-normal">
                  Based on institutional indicators, regulatory trends, sentiment analysis, and Gemini 2.5 synthesis.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* 3. Pros, Cons & Key Risks Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <ListCard title="Pros" items={data.pros} icon={ThumbsUp} iconColor="text-green-500" delay={0.6} />
        <ListCard title="Cons" items={data.cons} icon={ThumbsDown} iconColor="text-red-500" delay={0.7} />
        <ListCard title="Key Risks" items={data.risks} icon={AlertTriangle} iconColor="text-orange-500" delay={0.8} />
      </div>

      {/* 4. News Context Block (Full-Width) */}
      <Card className="bg-background/40 backdrop-blur-sm border-border/50 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 p-6 opacity-[0.03] pointer-events-none">
          <Newspaper className="h-40 w-40" />
        </div>
        <CardHeader>
          <CardTitle className="text-sm font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
            <Newspaper className="h-4.5 w-4.5 text-primary" /> Market News & Context Summary
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-foreground/90 leading-relaxed text-sm md:text-base italic">
            "{data.latestNewsSummary || data.newsSummary}"
          </p>
        </CardContent>
      </Card>

      {/* 5. Future Outlook Block (Full-Width) */}
      <Card className="bg-gradient-to-br from-primary/[0.02] to-transparent backdrop-blur-sm border-border/50 shadow-md">
        <CardHeader>
          <CardTitle className="text-sm font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
            <TrendingUp className="h-4.5 w-4.5 text-primary" /> Structural Future Outlook
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-foreground/90 leading-relaxed text-sm md:text-base font-medium">
            {data.futureOutlook}
          </p>
        </CardContent>
      </Card>

    </div>
  );
}
