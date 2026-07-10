import { useState, useEffect, useRef } from "react";
import { Search, Loader2, X, ArrowRight, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { useInvestStore } from "@/store/useInvestStore";

const PLACEHOLDERS = ["Apple", "Microsoft", "NVIDIA", "Tesla", "TCS", "Amazon", "Alphabet"];

function CompanyLogo({ logoUrl, name, symbol }: { logoUrl: string | null; name: string; symbol: string }) {
  const [hasError, setHasError] = useState(false);

  if (!logoUrl || hasError) {
    return (
      <div className="h-8 w-8 rounded bg-muted flex items-center justify-center flex-shrink-0 text-[10px] font-bold text-muted-foreground border border-border/80">
        {symbol.slice(0, 3)}
      </div>
    );
  }

  return (
    <div className="h-8 w-8 rounded bg-white flex items-center justify-center p-1 border border-border flex-shrink-0">
      <img 
        src={logoUrl} 
        alt={`${name} logo`} 
        className="max-h-full max-w-full object-contain"
        onError={() => setHasError(true)}
      />
    </div>
  );
}

export function SearchForm() {
  const [query, setQuery] = useState("");
  const [placeholderIdx, setPlaceholderIdx] = useState(0);
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [highlightedIdx, setHighlightedIdx] = useState(-1);
  
  const router = useRouter();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { analyzeCompany, isLoading } = useInvestStore();

  // Rotate placeholders every 3s
  useEffect(() => {
    const timer = setInterval(() => {
      setPlaceholderIdx((prev) => (prev + 1) % PLACEHOLDERS.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  // Debounced suggestion search logic
  useEffect(() => {
    if (query.trim().length < 2) {
      setSuggestions([]);
      setShowDropdown(false);
      return;
    }

    const delayDebounce = setTimeout(async () => {
      setIsSearching(true);
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
        if (res.ok) {
          const data = await res.json();
          if (data.success) {
            setSuggestions(data.data);
            setShowDropdown(data.data.length > 0);
          }
        }
      } catch (err) {
        console.error("Suggestions fetch error:", err);
      } finally {
        setIsSearching(false);
      }
    }, 300); // 300ms debounce

    return () => clearTimeout(delayDebounce);
  }, [query]);

  // Handle clicking outside to close suggestions
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const triggerAnalysis = async (companyName: string) => {
    setShowDropdown(false);
    setQuery(companyName);
    await analyzeCompany(companyName, router);
  };

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    if (highlightedIdx >= 0 && highlightedIdx < suggestions.length) {
      triggerAnalysis(suggestions[highlightedIdx].symbol);
    } else {
      triggerAnalysis(query);
    }
  };

  // Keyboard navigation for dropdown accessibility
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!showDropdown || suggestions.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlightedIdx((prev) => (prev + 1) % suggestions.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlightedIdx((prev) => (prev - 1 + suggestions.length) % suggestions.length);
    } else if (e.key === "Escape") {
      setShowDropdown(false);
      setHighlightedIdx(-1);
    }
  };

  return (
    <div className="relative w-full max-w-2xl" ref={dropdownRef}>
      <motion.form 
        onSubmit={handleAnalyze}
        className="relative flex w-full flex-col sm:flex-row items-center gap-3 p-1 rounded-2xl bg-muted/30 border border-border/40 backdrop-blur-xl shadow-lg"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <div className="relative w-full flex-1">
          <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground/80" />
          <Input
            type="text"
            placeholder={`Search for a company (e.g. ${PLACEHOLDERS[placeholderIdx]})...`}
            className="h-13 w-full border-0 bg-transparent pl-12 pr-12 text-base md:text-lg focus-visible:ring-0 focus-visible:ring-offset-0 text-foreground"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setHighlightedIdx(-1);
            }}
            onFocus={() => {
              if (suggestions.length > 0) setShowDropdown(true);
            }}
            onKeyDown={handleKeyDown}
            disabled={isLoading}
            required
          />
          <AnimatePresence>
            {(query || isSearching) && (
              <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-2 z-10">
                {isSearching && <Loader2 className="h-4 w-4 animate-spin text-muted-foreground/75" />}
                {query && (
                  <motion.button
                    type="button"
                    onClick={() => {
                      setQuery("");
                      setSuggestions([]);
                      setShowDropdown(false);
                    }}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="p-1 rounded-full hover:bg-muted text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </motion.button>
                )}
              </div>
            )}
          </AnimatePresence>
        </div>
        <Button 
          type="submit" 
          size="lg"
          disabled={!query.trim() || isLoading}
          className="w-full sm:w-auto h-12 rounded-xl px-6 text-sm font-semibold shadow-md active:scale-[0.98] transition-all bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 text-white border-0 hover:shadow-lg hover:shadow-pink-500/20 cursor-pointer flex gap-2 items-center justify-center"
        >
          {isLoading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Analyzing...
            </>
          ) : (
            <>
              Analyze <ArrowRight className="h-4 w-4" />
            </>
          )}
        </Button>
      </motion.form>

      {/* Autocomplete Search suggestions dropdown */}
      <AnimatePresence>
        {showDropdown && suggestions.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full left-0 right-0 mt-2 z-50 overflow-hidden rounded-xl border border-border/80 bg-background/95 backdrop-blur-xl shadow-xl max-h-[300px] overflow-y-auto"
          >
            <div className="p-1.5 space-y-0.5">
              {suggestions.map((item, idx) => (
                <div
                  key={`${item.symbol}-${idx}`}
                  onClick={() => triggerAnalysis(item.symbol)}
                  className={`flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg text-sm text-foreground/90 cursor-pointer transition-colors ${
                    idx === highlightedIdx 
                      ? "bg-primary/10 text-primary font-medium" 
                      : "hover:bg-muted/60"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <CompanyLogo logoUrl={item.logoUrl} name={item.name} symbol={item.symbol} />
                    <div className="text-left">
                      <p className="font-medium truncate max-w-[250px] sm:max-w-[320px]">{item.name}</p>
                      <p className="text-[10px] text-muted-foreground">{item.industry}</p>
                    </div>
                  </div>
                  <Badge variant="outline" className="text-[10px] px-1.5 py-0">
                    {item.symbol}
                  </Badge>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
