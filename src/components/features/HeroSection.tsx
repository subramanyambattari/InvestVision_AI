"use client";

import { motion } from "framer-motion";
import { SearchForm } from "./SearchForm";
import { BarChart3, Newspaper, Target, ShieldAlert, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const FADE_UP_ANIMATION_VARIANTS = {
  hidden: { opacity: 0, y: 20, filter: "blur(20px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 1, ease: [0.16, 1, 0.3, 1] as const } },
};

export function HeroSection() {
  return (
    <section className="relative flex min-h-[90vh] w-full flex-col items-center justify-start overflow-hidden bg-background px-4 pt-16 pb-20">
      
      {/* Premium background radial blurs and grid lines */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[10%] h-[600px] w-[600px] rounded-full bg-purple-500/10 blur-3xl opacity-30 dark:opacity-20" />
        <div className="absolute top-[20%] right-[-10%] h-[500px] w-[500px] rounded-full bg-blue-500/10 blur-3xl opacity-30 dark:opacity-20" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      </div>

      <motion.div 
        initial="hidden"
        animate="show"
        viewport={{ once: true }}
        variants={{
          hidden: {},
          show: {
            transition: {
              staggerChildren: 0.15,
            },
          },
        }}
        className="z-10 flex w-full max-w-5xl flex-col items-center text-center"
      >
        
        {/* Value Prop Tag */}
        <motion.div variants={FADE_UP_ANIMATION_VARIANTS}>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3.5 py-1.5 text-xs font-semibold text-primary backdrop-blur-md mb-6 border border-primary/20 tracking-wider uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
            InvestVision Pro Platform
          </span>
        </motion.div>
        
        {/* Core Value Title */}
        <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-6xl md:text-7xl lg:text-8xl text-foreground">
          <motion.div variants={FADE_UP_ANIMATION_VARIANTS}>
            AI Investment
          </motion.div>
          <motion.div variants={FADE_UP_ANIMATION_VARIANTS}>
            <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 bg-clip-text text-transparent">Research Platform</span>
          </motion.div>
        </h1>
        
        {/* Subtitle */}
        <motion.p 
          variants={FADE_UP_ANIMATION_VARIANTS}
          className="mb-8 max-w-2xl text-base font-normal text-muted-foreground sm:text-lg md:text-xl"
        >
          Instant, institutional-grade market intelligence. Get SWOT analysis, deep balance sheet summaries, and automated risk scoring powered by Gemini 2.5 Flash.
        </motion.p>

        {/* Interactive Search Bar */}
        <motion.div variants={FADE_UP_ANIMATION_VARIANTS} className="w-full max-w-2xl mb-8">
          <SearchForm />
        </motion.div>

        {/* Trust Stats / Badges */}
        <motion.div 
          variants={FADE_UP_ANIMATION_VARIANTS}
          className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 mb-20 text-xs font-medium text-muted-foreground uppercase tracking-widest"
        >
          <span className="flex items-center gap-1.5">✓ Gemini 2.5 Flash</span>
          <span className="flex items-center gap-1.5">✓ Real-Time Web Search</span>
          <span className="flex items-center gap-1.5">✓ Institutional Grade</span>
          <span className="flex items-center gap-1.5">✓ Neon Postgres Saved</span>
        </motion.div>

        {/* Feature Highlights Grid */}
        <motion.div 
          variants={FADE_UP_ANIMATION_VARIANTS}
          className="w-full grid grid-cols-1 md:grid-cols-2 gap-6 text-left max-w-5xl"
        >
          {[
            {
              icon: BarChart3,
              title: "Algorithmic Scoring",
              desc: "Quantitative investment scores derived from real-time health indices and fundamentals.",
              color: "text-violet-400",
              bg: "bg-violet-500/10 border-violet-500/20"
            },
            {
              icon: Newspaper,
              title: "Contextual Intelligence",
              desc: "Real-time news extraction and semantic clustering via Tavily Search integration.",
              color: "text-blue-400",
              bg: "bg-blue-500/10 border-blue-500/20"
            },
            {
              icon: Target,
              title: "Automated SWOT",
              desc: "Granular strengths, opportunities, and weaknesses matrix generated in seconds.",
              color: "text-emerald-400",
              bg: "bg-emerald-500/10 border-emerald-500/20"
            },
            {
              icon: ShieldAlert,
              title: "Conviction Advisory",
              desc: "Strict BUY/PASS recommendations derived from aggregate AI consensus.",
              color: "text-rose-400",
              bg: "bg-rose-500/10 border-rose-500/20"
            }
          ].map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: 0.1 + (i * 0.1), ease: [0.16, 1, 0.3, 1] }}
              className="group relative h-full min-h-[240px]"
            >
              {/* Animated Glow Behind Card on Hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-primary/5 rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              
              <Card className="relative h-full bg-zinc-900/40 backdrop-blur-xl border border-white/10 hover:border-white/30 transition-all duration-500 overflow-hidden rounded-3xl shadow-2xl">
                {/* Subtle Inner Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/[0.08] to-transparent pointer-events-none" />
                
                {/* Dot Pattern Background */}
                <div className="absolute inset-0 opacity-[0.05] group-hover:opacity-[0.1] transition-opacity duration-500 pointer-events-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:20px_20px]" />
                
                {/* Top highlight line */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-40 group-hover:opacity-100 transition-opacity duration-500" />
                
                <CardContent className="p-8 flex flex-col justify-between h-full relative z-10">
                  <div>
                    <div className={`flex items-center justify-center h-14 w-14 rounded-2xl mb-6 border shadow-inner ${f.color} ${f.bg} group-hover:scale-110 transition-transform duration-500`}>
                      <f.icon className="h-6 w-6" />
                    </div>
                    <h3 className="font-bold text-foreground text-xl tracking-tight mb-3">{f.title}</h3>
                    <p className="text-zinc-400 text-sm leading-relaxed max-w-sm">{f.desc}</p>
                  </div>
                  
                  <div className="mt-8 flex items-center gap-2 text-sm font-semibold text-zinc-500 group-hover:text-primary transition-colors duration-300">
                    Explore Feature <ArrowRight className="h-4 w-4 -translate-x-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
