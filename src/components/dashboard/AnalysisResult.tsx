"use client";

import { motion } from "framer-motion";
import { 
  Building2, Activity, Target, AlertTriangle, 
  ThumbsUp, ThumbsDown, Zap, ShieldAlert,
  Newspaper, TrendingUp, BarChart3, UserCircle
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
      
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border/40 pb-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h2 className="text-4xl font-bold tracking-tight">{data.companyName}</h2>
            {data.ticker && (
              <Badge variant="outline" className="text-sm px-2 py-0.5 bg-background">
                {data.ticker}
              </Badge>
            )}
          </div>
          <p className="text-muted-foreground text-lg flex items-center gap-2">
            <Building2 className="h-5 w-5" /> {data.industry}
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <Badge variant={isInvest ? "default" : "destructive"} className="text-lg px-4 py-1">
            {data.recommendation}
          </Badge>
        </div>
      </div>

      {/* Top Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard 
          title="Investment Score" 
          value={`${data.investmentScore}/100`} 
          icon={Target} 
          delay={0.1}
        />
        <MetricCard 
          title="AI Confidence" 
          value={`${data.confidence}%`} 
          icon={Activity} 
          delay={0.2} 
        />
        <MetricCard 
          title="Market Cap" 
          value={data.marketCap} 
          icon={BarChart3} 
          delay={0.3} 
        />
        <MetricCard 
          title="CEO" 
          value={data.ceo} 
          icon={UserCircle} 
          delay={0.4} 
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column (Wider) */}
        <div className="lg:col-span-2 space-y-8">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
            <Card className="bg-background/40 backdrop-blur-sm border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-xl">
                  <Building2 className="h-5 w-5 text-primary" />
                  Business Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed text-base">
                  {data.summary}
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <ListCard title="Strengths" items={data.strengths} icon={Zap} iconColor="text-green-500" delay={0.4} />
            <ListCard title="Weaknesses" items={data.weaknesses} icon={AlertTriangle} iconColor="text-orange-500" delay={0.5} />
            <ListCard title="Opportunities" items={data.opportunities} icon={TrendingUp} iconColor="text-blue-500" delay={0.6} />
            <ListCard title="Threats" items={data.threats} icon={ShieldAlert} iconColor="text-red-500" delay={0.7} />
          </div>
        </div>

        {/* Right Column (Narrower) */}
        <div className="space-y-4">
          <ListCard title="Pros" items={data.pros} icon={ThumbsUp} iconColor="text-green-500" delay={0.8} />
          <ListCard title="Cons" items={data.cons} icon={ThumbsDown} iconColor="text-red-500" delay={0.9} />
          <ListCard title="Key Risks" items={data.risks} icon={AlertTriangle} iconColor="text-orange-500" delay={1.0} />
          
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.1 }}>
            <Card className="bg-muted/30 border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Newspaper className="h-5 w-5 text-primary" />
                  Latest News Context
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground italic">
                  "{data.latestNewsSummary}"
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>

      </div>
    </div>
  );
}
