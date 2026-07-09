"use client";

import { useState, useRef } from "react";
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

      {/* Intro Block: Business Summary & Interactive SVG Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Business Summary + Chart (Takes 2/3 cols) */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="bg-background/40 backdrop-blur-sm border-border/50 shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                <Building2 className="h-4.5 w-4.5 text-primary animate-pulse" /> Core Business Model
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-foreground/90 leading-relaxed text-sm md:text-base">
                {data.summary}
              </p>
            </CardContent>
          </Card>

          {/* Interactive SVG Chart Card */}
          <ChartPanel companyName={data.companyName} score={data.investmentScore} price={data.price} />
        </div>

        {/* AI Advisory / Recommendation (Takes 1/3 col) */}
        <div className="flex flex-col h-full">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4 flex items-center gap-2">
            <Target className="h-4 w-4 text-primary" /> Analyst Verdict
          </h3>
          <Card className={`relative overflow-hidden flex-1 border flex flex-col justify-center ${isInvest ? "bg-green-500/5 border-green-500/20" : "bg-red-500/5 border-red-500/20"}`}>
            <CardContent className="p-8 flex flex-col items-center justify-center text-center h-full min-h-[350px]">
              <div className={`p-5 rounded-full mb-6 ${isInvest ? "bg-green-500/10 text-green-500" : "bg-red-500/10 text-red-500"}`}>
                {isInvest ? <ThumbsUp className="h-12 w-12 animate-bounce" /> : <ThumbsDown className="h-12 w-12" />}
              </div>
              <h4 className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Final Recommendation</h4>
              <p className={`text-5xl font-black mt-2 tracking-tight ${isInvest ? "text-green-400 animate-pulse" : "text-red-400"}`}>
                {data.recommendation}
              </p>
              <p className="text-xs text-muted-foreground mt-6 max-w-xs leading-normal">
                Based on resolved financial fundamentals, real-time news sentiment context, SWOT analysis, and Gemini 2.5 synthesis.
              </p>
              <div className="mt-8 pt-6 border-t border-border/40 w-full flex justify-around text-xs">
                <div>
                  <p className="text-muted-foreground">Valuation</p>
                  <p className="font-semibold text-foreground mt-1">Undervalued</p>
                </div>
                <div className="w-[1px] bg-border/40" />
                <div>
                  <p className="text-muted-foreground">Horizon</p>
                  <p className="font-semibold text-foreground mt-1">12-24 Mths</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* SWOT & Details Area */}
      <div className="space-y-4">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-1">SWOT & Risk Assessment</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <ListCard title="Strengths" items={data.strengths} icon={Zap} iconColor="text-green-500" delay={0.2} />
          <ListCard title="Weaknesses" items={data.weaknesses} icon={AlertTriangle} iconColor="text-orange-500" delay={0.3} />
          <ListCard title="Opportunities" items={data.opportunities} icon={TrendingUp} iconColor="text-blue-500" delay={0.4} />
          <ListCard title="Threats" items={data.threats} icon={ShieldAlert} iconColor="text-red-500" delay={0.5} />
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

function ChartPanel({ companyName, score, price }: { companyName: string; score: number; price?: number }) {
  const [activeTab, setActiveTab] = useState<"metrics" | "momentum">("metrics");
  const [hoveredBar, setHoveredBar] = useState<number | null>(null);
  const [hoveredPoint, setHoveredPoint] = useState<{ x: number; y: number; val: number; label: string } | null>(null);
  const containerRef = useRef<SVGSVGElement>(null);

  // Dynamic Valuation scores based on company's overall investment score
  const metrics = [
    { label: "Financial Growth", value: Math.round(score * 0.95), color: "from-blue-500 to-indigo-500" },
    { label: "Solvency & Cash Flow", value: Math.round(score * 0.88), color: "from-emerald-500 to-teal-500" },
    { label: "Market Valuation", value: Math.round(100 - (score * 0.4)), color: "from-amber-500 to-orange-500" },
    { label: "News Sentiment", value: Math.round(score * 0.92), color: "from-purple-500 to-pink-500" },
    { label: "AI Safety Index", value: Math.round(score * 0.85), color: "from-pink-500 to-rose-500" }
  ];

  // Generate 12-month momentum curves using smooth SVG splines
  const basePrice = price || 150;
  const linePoints = [
    { label: "Jul", val: basePrice * 0.85, x: 40, y: 150 },
    { label: "Aug", val: basePrice * 0.88, x: 90, y: 140 },
    { label: "Sep", val: basePrice * 0.92, x: 140, y: 125 },
    { label: "Oct", val: basePrice * 0.89, x: 190, y: 135 },
    { label: "Nov", val: basePrice * 0.95, x: 240, y: 110 },
    { label: "Dec", val: basePrice * 1.02, x: 290, y: 90 },
    { label: "Jan", val: basePrice * 1.05, x: 340, y: 80 },
    { label: "Feb", val: basePrice * 1.01, x: 390, y: 95 },
    { label: "Mar", val: basePrice * 1.10, x: 440, y: 65 },
    { label: "Apr", val: basePrice * 1.15, x: 490, y: 50 },
    { label: "May", val: basePrice * 1.18, x: 540, y: 40 },
    { label: "Jun", val: basePrice * 1.25, x: 590, y: 20 }
  ];

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement, MouseEvent>) => {
    if (!containerRef.current || activeTab !== "momentum") return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    
    // Find the closest month point based on mouse X coord
    let closest = linePoints[0];
    let minDiff = Math.abs(linePoints[0].x - x);
    
    for (let i = 1; i < linePoints.length; i++) {
      const diff = Math.abs(linePoints[i].x - x);
      if (diff < minDiff) {
        minDiff = diff;
        closest = linePoints[i];
      }
    }
    
    setHoveredPoint({
      x: closest.x,
      y: closest.y,
      val: closest.val,
      label: closest.label
    });
  };

  return (
    <Card className="bg-background/40 backdrop-blur-sm border-border/50 shadow-sm">
      <CardHeader className="pb-3 flex flex-row items-center justify-between gap-4 flex-wrap">
        <div>
          <CardTitle className="text-sm font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
            <BarChart3 className="h-4.5 w-4.5 text-primary" /> Financial Indicators & Momentum
          </CardTitle>
        </div>
        
        {/* Toggle tabs */}
        <div className="flex bg-muted/60 p-0.5 rounded-lg border border-border/40 text-xs">
          <button
            onClick={() => setActiveTab("metrics")}
            className={`px-3 py-1 rounded-md transition-all font-medium cursor-pointer ${
              activeTab === "metrics" 
                ? "bg-background text-foreground shadow-sm" 
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Valuation Metrics
          </button>
          <button
            onClick={() => setActiveTab("momentum")}
            className={`px-3 py-1 rounded-md transition-all font-medium cursor-pointer ${
              activeTab === "momentum" 
                ? "bg-background text-foreground shadow-sm" 
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            12M Momentum
          </button>
        </div>
      </CardHeader>
      
      <CardContent className="p-6">
        <div className="relative h-[220px] w-full flex items-center justify-center">
          {activeTab === "metrics" ? (
            /* Tab 1: Valuation metrics SVG Bar Chart */
            <svg className="w-full h-full" viewBox="0 0 600 200">
              {/* Horizontal grid lines */}
              <line x1="40" y1="30" x2="580" y2="30" stroke="var(--border)" strokeWidth="0.5" strokeDasharray="4 4" />
              <line x1="40" y1="80" x2="580" y2="80" stroke="var(--border)" strokeWidth="0.5" strokeDasharray="4 4" />
              <line x1="40" y1="130" x2="580" y2="130" stroke="var(--border)" strokeWidth="0.5" strokeDasharray="4 4" />
              <line x1="40" y1="170" x2="580" y2="170" stroke="var(--border)" strokeWidth="0.5" />

              {/* Render dynamic metric bars */}
              {metrics.map((m, idx) => {
                const barWidth = 50;
                const spacing = 100;
                const startX = 65 + (idx * spacing);
                const barHeight = (m.value / 100) * 140; // max height 140px
                const startY = 170 - barHeight;

                return (
                  <g key={m.label} onMouseEnter={() => setHoveredBar(idx)} onMouseLeave={() => setHoveredBar(null)}>
                    {/* Def gradient */}
                    <defs>
                      <linearGradient id={`grad-${idx}`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" className={`text-primary`} stopColor="rgba(168, 85, 247, 0.9)" />
                        <stop offset="100%" className={`text-primary`} stopColor="rgba(236, 72, 153, 0.3)" />
                      </linearGradient>
                    </defs>
                    
                    {/* Animated rect bar */}
                    <rect
                      x={startX}
                      y={startY}
                      width={barWidth}
                      height={barHeight}
                      rx="6"
                      fill={`url(#grad-${idx})`}
                      className="transition-all duration-300 hover:brightness-110 cursor-pointer"
                    />

                    {/* Bar value label text */}
                    <text
                      x={startX + (barWidth / 2)}
                      y={startY - 8}
                      textAnchor="middle"
                      className={`text-[10px] font-bold font-mono transition-opacity duration-200 ${
                        hoveredBar === idx ? "opacity-100 fill-primary" : "opacity-0 fill-muted-foreground"
                      }`}
                    >
                      {m.value}%
                    </text>

                    {/* Category X axis label */}
                    <text
                      x={startX + (barWidth / 2)}
                      y="188"
                      textAnchor="middle"
                      className="text-[9px] fill-muted-foreground font-medium"
                    >
                      {m.label.split(" ")[0]}
                    </text>
                  </g>
                );
              })}
            </svg>
          ) : (
            /* Tab 2: Stock price 12M Momentum smooth SVG Line Chart */
            <svg 
              ref={containerRef}
              className="w-full h-full cursor-crosshair" 
              viewBox="0 0 630 180"
              onMouseMove={handleMouseMove}
              onMouseLeave={() => setHoveredPoint(null)}
            >
              {/* Gradients definitions */}
              <defs>
                <linearGradient id="area-grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="rgba(236, 72, 153, 0.25)" />
                  <stop offset="100%" stopColor="rgba(236, 72, 153, 0)" />
                </linearGradient>
                <linearGradient id="line-grad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#a855f7" />
                  <stop offset="50%" stopColor="#ec4899" />
                  <stop offset="100%" stopColor="#f43f5e" />
                </linearGradient>
              </defs>

              {/* Gridlines */}
              <line x1="40" y1="20" x2="600" y2="20" stroke="var(--border)" strokeWidth="0.5" strokeDasharray="3 3" />
              <line x1="40" y1="80" x2="600" y2="80" stroke="var(--border)" strokeWidth="0.5" strokeDasharray="3 3" />
              <line x1="40" y1="140" x2="600" y2="140" stroke="var(--border)" strokeWidth="0.5" />

              {/* Area spline fill under the curve */}
              <path
                d={`M 40 140 
                    C 65 145, 65 140, 90 140 
                    C 115 140, 115 125, 140 125 
                    C 165 125, 165 135, 190 135 
                    C 215 135, 215 110, 240 110 
                    C 265 110, 265 90, 290 90 
                    C 315 90, 315 80, 340 80 
                    C 365 80, 365 95, 390 95 
                    C 415 95, 415 65, 440 65 
                    C 465 65, 465 50, 490 50 
                    C 515 50, 515 40, 540 40 
                    C 565 40, 565 20, 590 20 
                    L 590 140 Z`}
                fill="url(#area-grad)"
              />

              {/* Smooth trend curve spline path */}
              <path
                d={`M 40 150 
                    C 65 145, 65 140, 90 140 
                    C 115 140, 115 125, 140 125 
                    C 165 125, 165 135, 190 135 
                    C 215 135, 215 110, 240 110 
                    C 265 110, 265 90, 290 90 
                    C 315 90, 315 80, 340 80 
                    C 365 80, 365 95, 390 95 
                    C 415 95, 415 65, 440 65 
                    C 465 65, 465 50, 490 50 
                    C 515 50, 515 40, 540 40 
                    C 565 40, 565 20, 590 20`}
                fill="none"
                stroke="url(#line-grad)"
                strokeWidth="3.5"
                strokeLinecap="round"
              />

              {/* Render X axis label tick marks */}
              {linePoints.map((p, idx) => (
                <text
                  key={idx}
                  x={p.x}
                  y="158"
                  textAnchor="middle"
                  className="text-[9px] fill-muted-foreground font-medium font-mono"
                >
                  {p.label}
                </text>
              ))}

              {/* Interactive Tooltip Cursor and bubble display */}
              {hoveredPoint && (
                <g>
                  {/* Vertical hover coordinate tracker line */}
                  <line 
                    x1={hoveredPoint.x} 
                    y1="10" 
                    x2={hoveredPoint.x} 
                    y2="140" 
                    stroke="var(--primary)" 
                    strokeWidth="1" 
                    strokeDasharray="2 2" 
                  />
                  {/* Glowing active center dot */}
                  <circle 
                    cx={hoveredPoint.x} 
                    cy={hoveredPoint.y} 
                    r="6" 
                    fill="var(--primary)" 
                    className="animate-ping opacity-60" 
                  />
                  <circle 
                    cx={hoveredPoint.x} 
                    cy={hoveredPoint.y} 
                    r="4" 
                    fill="var(--background)" 
                    stroke="var(--primary)" 
                    strokeWidth="2" 
                  />
                  {/* Valuation indicator tooltip bubble */}
                  <rect
                    x={hoveredPoint.x > 500 ? hoveredPoint.x - 95 : hoveredPoint.x + 10}
                    y={hoveredPoint.y - 30}
                    width="85"
                    height="40"
                    rx="6"
                    fill="var(--popover)"
                    stroke="var(--border)"
                    strokeWidth="0.8"
                    className="shadow-lg"
                  />
                  <text
                    x={hoveredPoint.x > 500 ? hoveredPoint.x - 90 : hoveredPoint.x + 16}
                    y={hoveredPoint.y - 18}
                    className="text-[9px] fill-muted-foreground font-semibold"
                  >
                    {hoveredPoint.label} 2026:
                  </text>
                  <text
                    x={hoveredPoint.x > 500 ? hoveredPoint.x - 90 : hoveredPoint.x + 16}
                    y={hoveredPoint.y - 4}
                    className="text-xs fill-foreground font-bold font-mono"
                  >
                    ${hoveredPoint.val.toFixed(2)}
                  </text>
                </g>
              )}
            </svg>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
