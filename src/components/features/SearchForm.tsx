"use client";

import { useState } from "react";
import { Search, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useInvestStore } from "@/store/useInvestStore";

export function SearchForm() {
  const [query, setQuery] = useState("");
  const router = useRouter();
  const { analyzeCompany, isLoading } = useInvestStore();

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    
    // Call the global store which handles the API request and routing
    await analyzeCompany(query, router);
  };

  return (
    <motion.form 
      onSubmit={handleAnalyze}
      className="relative flex w-full max-w-2xl items-center gap-2"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Enter a company name (e.g., Apple, Tesla, Nvidia)..."
          className="h-14 w-full rounded-full bg-background pl-11 pr-4 text-lg shadow-sm border-muted/50 focus-visible:ring-primary/20 transition-all"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          disabled={isLoading}
          required
        />
      </div>
      <Button 
        type="submit" 
        size="lg"
        disabled={!query.trim() || isLoading}
        className="h-14 rounded-full px-8 text-base font-medium shadow-md transition-all active:scale-95"
      >
        {isLoading ? (
          <>
            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            Analyzing...
          </>
        ) : (
          "Analyze"
        )}
      </Button>
    </motion.form>
  );
}
