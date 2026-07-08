"use client";

import { motion } from "framer-motion";
import { SearchForm } from "./SearchForm";

export function HeroSection() {
  return (
    <section className="relative flex min-h-[80vh] w-full flex-col items-center justify-center overflow-hidden bg-background px-4 pt-16">
      {/* Abstract Background Elements (Apple-inspired subtle gradients) */}
      <div className="absolute inset-0 z-0 flex items-center justify-center overflow-hidden opacity-50 dark:opacity-20 pointer-events-none">
        <div className="absolute top-1/4 h-[500px] w-[500px] rounded-full bg-primary/10 blur-3xl mix-blend-multiply transition-all" />
        <div className="absolute top-1/3 left-1/4 h-[400px] w-[400px] rounded-full bg-blue-500/10 blur-3xl mix-blend-multiply transition-all" />
      </div>

      <div className="z-10 flex w-full max-w-4xl flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block rounded-full bg-muted/50 px-3 py-1 text-sm font-medium text-muted-foreground backdrop-blur-md mb-6 border border-border/50">
            Powered by Gemini 2.5 Flash
          </span>
        </motion.div>
        
        <motion.h1 
          className="mb-6 text-5xl font-semibold tracking-tight sm:text-6xl md:text-7xl lg:text-8xl bg-gradient-to-br from-foreground to-foreground/70 bg-clip-text text-transparent"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          InvestVision AI
        </motion.h1>
        
        <motion.p 
          className="mb-10 max-w-2xl text-lg font-medium text-muted-foreground sm:text-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Data-driven investment research at your fingertips. Get institutional-grade 
          analysis, SWOT breakdowns, and market outlooks in seconds.
        </motion.p>

        <SearchForm />
      </div>
    </section>
  );
}
