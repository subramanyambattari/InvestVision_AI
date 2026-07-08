"use client";

import { motion } from "framer-motion";
import { SearchForm } from "./SearchForm";
import { BarChart3, Newspaper, Target, ShieldAlert, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function HeroSection() {
  return (
    <section className="relative flex min-h-[90vh] w-full flex-col items-center justify-start overflow-hidden bg-background px-4 pt-16 pb-20">
      
      {/* Premium background radial blurs and grid lines */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[10%] h-[600px] w-[600px] rounded-full bg-purple-500/10 blur-3xl opacity-30 dark:opacity-20" />
        <div className="absolute top-[20%] right-[-10%] h-[500px] w-[500px] rounded-full bg-blue-500/10 blur-3xl opacity-30 dark:opacity-20" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      </div>

      <div className="z-10 flex w-full max-w-5xl flex-col items-center text-center">
        
        {/* Value Prop Tag */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3.5 py-1.5 text-xs font-semibold text-primary backdrop-blur-md mb-6 border border-primary/20 tracking-wider uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
            InvestVision Pro Platform
          </span>
        </motion.div>
        
        {/* Core Value Title */}
        <motion.h1 
          className="mb-6 text-4xl font-bold tracking-tight sm:text-6xl md:text-7xl lg:text-8xl text-foreground"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          AI Investment <br />
          <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 bg-clip-text text-transparent">Research Platform</span>
        </motion.h1>
        
        {/* Subtitle */}
        <motion.p 
          className="mb-8 max-w-2xl text-base font-normal text-muted-foreground sm:text-lg md:text-xl"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Instant, institutional-grade market intelligence. Get SWOT analysis, deep balance sheet summaries, and automated risk scoring powered by Gemini 2.5 Flash.
        </motion.p>

        {/* Interactive Search Bar */}
        <div className="w-full max-w-2xl mb-8">
          <SearchForm />
        </div>

        {/* Trust Stats / Badges */}
        <motion.div 
          className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 mb-20 text-xs font-medium text-muted-foreground uppercase tracking-widest"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <span className="flex items-center gap-1.5">✓ Gemini 2.5 Flash</span>
          <span className="flex items-center gap-1.5">✓ Real-Time Web Search</span>
          <span className="flex items-center gap-1.5">✓ Institutional Grade</span>
          <span className="flex items-center gap-1.5">✓ Neon Postgres Saved</span>
        </motion.div>

        {/* Feature Highlights Grid */}
        <div className="w-full grid grid-cols-2 md:grid-cols-4 gap-4 text-left">
          {[
            {
              icon: BarChart3,
              title: "Investment Score",
              desc: "Quantitative score based on key health indices",
              color: "text-purple-400"
            },
            {
              icon: Newspaper,
              title: "Latest News",
              desc: "Contextual, real-time news extraction via Tavily Search",
              color: "text-blue-400"
            },
            {
              icon: Target,
              title: "SWOT Analysis",
              desc: "Granular strengths, opportunities, and weaknesses matrix",
              color: "text-green-400"
            },
            {
              icon: ShieldAlert,
              title: "AI Recommendation",
              desc: "Strict BUY/PASS advisory derived from consensus",
              color: "text-red-400"
            }
          ].map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 + (i * 0.1) }}
              whileHover={{ y: -6 }}
            >
              <Card className="h-full bg-background/40 backdrop-blur-xl border-border/40 hover:border-primary/20 hover:bg-muted/5 transition-all duration-300">
                <CardContent className="p-5 flex flex-col justify-between h-full">
                  <div>
                    <div className={`p-2.5 rounded-lg w-fit bg-muted/60 mb-4 ${f.color}`}>
                      <f.icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-semibold text-foreground text-sm tracking-tight mb-1">{f.title}</h3>
                    <p className="text-muted-foreground text-xs leading-normal">{f.desc}</p>
                  </div>
                  <div className="mt-4 flex items-center gap-1 text-[10px] font-semibold text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                    Learn more <ArrowRight className="h-3 w-3" />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
