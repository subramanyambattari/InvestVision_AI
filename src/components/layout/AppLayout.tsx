"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { 
  LayoutDashboard, 
  History, 
  Search, 
  PanelLeftClose, 
  PanelLeft, 
  Sun, 
  Moon, 
  Command, 
  Sparkles,
  Home,
  User,
  ArrowRight,
  TrendingUp,
  X,
  Loader2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { useInvestStore } from "@/store/useInvestStore";
import { Navbar } from "./Navbar";

export function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  
  // Sidebar open/collapsed state (desktop)
  const [sidebarOpen, setSidebarOpen] = useState(true);
  // Mobile drawer open state
  const [mobileOpen, setMobileOpen] = useState(false);
  // Command palette state
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  
  const { history, fetchHistory, setCurrentAnalysis, analyzeCompany, isLoading } = useInvestStore();

  // Load history on mount to feed the sidebar "Recent Analyses" list
  useEffect(() => {
    fetchHistory();
  }, [fetchHistory]);

  // Monitor Cmd+K/Ctrl+K shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setCommandPaletteOpen((prev) => !prev);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  // If we are on the landing page, keep the centered top nav layout
  if (pathname === "/") {
    return (
      <div className="relative min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
      </div>
    );
  }

  const handleRecentClick = (analysis: any) => {
    setCurrentAnalysis(analysis);
    router.push("/dashboard");
    setMobileOpen(false);
  };

  const recentAnalyses = history.slice(0, 5);

  return (
    <div className="relative min-h-screen flex bg-background text-foreground transition-all duration-300">
      {/* 1. Desktop Sidebar */}
      <aside 
        className={`hidden md:flex flex-col border-r border-border/40 bg-muted/20 backdrop-blur-xl h-screen sticky top-0 transition-all duration-300 z-30 ${
          sidebarOpen ? "w-64" : "w-16"
        }`}
      >
        {/* Brand header */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-border/30">
          {sidebarOpen ? (
            <Link href="/" className="flex items-center gap-2">
              <span className="font-semibold text-base tracking-tight text-foreground">
                InvestVision <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 bg-clip-text text-transparent font-bold">Pro</span>
              </span>
              <span className="rounded-md bg-muted px-1.5 py-0.5 text-[8px] font-medium text-muted-foreground border border-border/50">
                v1.0
              </span>
            </Link>
          ) : (
            <Link href="/" className="mx-auto">
              <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 bg-clip-text text-transparent font-bold text-lg">I</span>
            </Link>
          )}

          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="h-8 w-8 text-muted-foreground hover:text-foreground hidden md:flex cursor-pointer"
          >
            {sidebarOpen ? <PanelLeftClose className="h-4 w-4" /> : <PanelLeft className="h-4 w-4" />}
          </Button>
        </div>

        {/* Cmd+K Quick search button */}
        <div className="p-3 border-b border-border/30">
          <Button
            variant="outline"
            onClick={() => setCommandPaletteOpen(true)}
            className={`w-full h-9 justify-start text-muted-foreground text-xs font-normal border-border/50 bg-muted/40 hover:bg-muted/70 transition-all cursor-pointer ${
              sidebarOpen ? "px-3" : "px-0 justify-center"
            }`}
          >
            <Search className="h-4 w-4" />
            {sidebarOpen && (
              <div className="flex items-center justify-between w-full ml-2">
                <span>Quick search...</span>
                <kbd className="pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border border-border bg-background px-1.5 font-mono text-[10px] font-medium text-muted-foreground shadow-sm">
                  <span className="text-xs">⌘</span>K
                </kbd>
              </div>
            )}
          </Button>
        </div>

        {/* Primary nav links */}
        <nav className="flex-1 px-3 py-4 space-y-1.5 overflow-y-auto">
          <SidebarLink 
            href="/dashboard" 
            icon={<LayoutDashboard className="h-4 w-4" />} 
            label="Dashboard" 
            active={pathname === "/dashboard"} 
            collapsed={!sidebarOpen} 
          />
          <SidebarLink 
            href="/history" 
            icon={<History className="h-4 w-4" />} 
            label="History" 
            active={pathname === "/history"} 
            collapsed={!sidebarOpen} 
          />
          <SidebarLink 
            href="/" 
            icon={<Home className="h-4 w-4" />} 
            label="New Analysis" 
            active={pathname === "/"} 
            collapsed={!sidebarOpen} 
          />

          {/* Recent analyses section */}
          {sidebarOpen && recentAnalyses.length > 0 && (
            <div className="pt-6 space-y-2">
              <span className="text-[10px] font-semibold text-muted-foreground/60 uppercase tracking-wider px-3">
                Recent Analyses
              </span>
              <div className="space-y-1">
                {recentAnalyses.map((analysis) => (
                  <button
                    key={analysis.id}
                    onClick={() => handleRecentClick(analysis)}
                    className="w-full flex items-center justify-between px-3 py-1.5 rounded-lg text-xs hover:bg-muted/60 text-muted-foreground hover:text-foreground transition-all text-left group cursor-pointer"
                  >
                    <div className="flex items-center gap-2 truncate">
                      {analysis.logoUrl ? (
                        <img src={analysis.logoUrl} className="h-4 w-4 rounded-sm object-contain" />
                      ) : (
                        <div className="h-4 w-4 rounded-sm bg-muted flex items-center justify-center font-bold text-[8px]">
                          {analysis.symbol.slice(0, 2)}
                        </div>
                      )}
                      <span className="truncate">{analysis.companyName}</span>
                    </div>
                    <span className="text-[10px] font-mono opacity-0 group-hover:opacity-100 transition-opacity bg-background px-1.5 py-0.5 rounded border border-border">
                      {analysis.symbol}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </nav>

        {/* Sidebar Footer / Profile Info */}
        <div className="p-4 border-t border-border/30 bg-muted/10">
          <div className="flex items-center justify-between">
            {sidebarOpen ? (
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-purple-500 to-pink-500 flex items-center justify-center text-white text-xs font-bold font-mono">
                  SB
                </div>
                <div className="text-left">
                  <p className="text-xs font-semibold truncate max-w-[120px]">Subramanyam B.</p>
                  <p className="text-[9px] text-muted-foreground/80 truncate max-w-[120px]">Analyst Pro</p>
                </div>
              </div>
            ) : (
              <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-purple-500 to-pink-500 flex items-center justify-center text-white text-xs font-bold font-mono mx-auto">
                SB
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* 2. Mobile Drawer Navigation Header */}
      <div className="flex flex-col flex-1 min-w-0">
        <header className="md:hidden h-14 border-b border-border/40 bg-background/80 backdrop-blur-md sticky top-0 flex items-center justify-between px-4 z-20">
          <Link href="/" className="flex items-center gap-1.5">
            <span className="font-semibold text-sm tracking-tight text-foreground">
              InvestVision <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 bg-clip-text text-transparent font-bold">Pro</span>
            </span>
          </Link>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setCommandPaletteOpen(true)}
              className="h-8 w-8 text-muted-foreground hover:text-foreground cursor-pointer"
            >
              <Search className="h-4.5 w-4.5" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="h-8 text-xs font-medium cursor-pointer"
            >
              Menu
            </Button>
          </div>
        </header>

        {/* Mobile Navigation Drawer overlay */}
        {mobileOpen && (
          <div className="md:hidden fixed inset-0 z-40 bg-background/95 backdrop-blur-xl animate-in fade-in duration-200">
            <div className="flex flex-col h-full p-6">
              <div className="flex items-center justify-between mb-8">
                <span className="font-bold text-lg bg-gradient-to-r from-purple-400 to-red-500 bg-clip-text text-transparent">
                  Navigation
                </span>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={() => setMobileOpen(false)}
                  className="h-8 w-8 cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>

              <div className="space-y-4 flex-1">
                <Link
                  href="/dashboard"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-3 text-lg font-medium p-2.5 rounded-lg hover:bg-muted/80"
                >
                  <LayoutDashboard className="h-5 w-5" /> Dashboard
                </Link>
                <Link
                  href="/history"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-3 text-lg font-medium p-2.5 rounded-lg hover:bg-muted/80"
                >
                  <History className="h-5 w-5" /> History
                </Link>
                <Link
                  href="/"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-3 text-lg font-medium p-2.5 rounded-lg hover:bg-muted/80"
                >
                  <Home className="h-5 w-5" /> New Analysis
                </Link>

                {recentAnalyses.length > 0 && (
                  <div className="pt-8">
                    <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block mb-3">
                      Recent Analyses
                    </span>
                    <div className="space-y-2">
                      {recentAnalyses.map((analysis) => (
                        <button
                          key={analysis.id}
                          onClick={() => handleRecentClick(analysis)}
                          className="w-full flex items-center justify-between p-2.5 rounded-lg text-sm bg-muted/30 hover:bg-muted text-left cursor-pointer"
                        >
                          <span className="font-medium truncate">{analysis.companyName}</span>
                          <Badge variant="outline">{analysis.symbol}</Badge>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="border-t border-border/40 pt-4 flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold font-mono">
                  SB
                </div>
                <div className="text-left">
                  <p className="text-sm font-semibold">Subramanyam B.</p>
                  <p className="text-xs text-muted-foreground">Analyst Pro</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 3. Main Workspace Area */}
        <main className="flex-1 overflow-y-auto px-4 py-6 md:px-10 md:py-8">
          {children}
        </main>
      </div>

      {/* 4. Command Palette Search Modal Dialog */}
      <CommandPalette 
        isOpen={commandPaletteOpen} 
        onClose={() => setCommandPaletteOpen(false)} 
        onAnalyze={async (companyName) => {
          setCommandPaletteOpen(false);
          await analyzeCompany(companyName, router);
        }}
        isLoading={isLoading}
      />
    </div>
  );
}

// Helper Link Component for Sidebar
function SidebarLink({ 
  href, 
  icon, 
  label, 
  active, 
  collapsed 
}: { 
  href: string; 
  icon: React.ReactNode; 
  label: string; 
  active: boolean; 
  collapsed: boolean; 
}) {
  return (
    <Link
      href={href}
      className={`flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium transition-all group relative ${
        active 
          ? "bg-primary/10 text-primary" 
          : "text-muted-foreground hover:text-foreground hover:bg-muted/40"
      }`}
    >
      <div className={`${active ? "text-primary animate-pulse" : "text-muted-foreground group-hover:text-foreground transition-colors"}`}>
        {icon}
      </div>
      
      {!collapsed && (
        <span className="animate-in fade-in duration-200">{label}</span>
      )}

      {/* Collapsed Tooltip fallback */}
      {collapsed && (
        <div className="absolute left-full ml-3 px-2 py-1 rounded bg-popover text-popover-foreground text-xs font-medium border border-border opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50 shadow-md">
          {label}
        </div>
      )}
    </Link>
  );
}

// Command Palette Search Component
function CommandPalette({ 
  isOpen, 
  onClose, 
  onAnalyze,
  isLoading
}: { 
  isOpen: boolean; 
  onClose: () => void; 
  onAnalyze: (name: string) => void;
  isLoading: boolean;
}) {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [highlightedIdx, setHighlightedIdx] = useState(-1);
  const paletteRef = useRef<HTMLDivElement>(null);

  // Close palette on overlay click
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (paletteRef.current && !paletteRef.current.contains(e.target as Node)) {
        onClose();
      }
    };
    if (isOpen) {
      document.addEventListener("mousedown", handleOutsideClick);
    }
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [isOpen, onClose]);

  // Debounced search logic for autocomplete suggestions
  useEffect(() => {
    if (query.trim().length < 2) {
      setSuggestions([]);
      return;
    }

    const delay = setTimeout(async () => {
      setIsSearching(true);
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
        if (res.ok) {
          const data = await res.json();
          if (data.success) {
            setSuggestions(data.data);
          }
        }
      } catch (err) {
        console.error("Palette search error:", err);
      } finally {
        setIsSearching(false);
      }
    }, 250);

    return () => clearTimeout(delay);
  }, [query]);

  // Handle keyboard interaction
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (suggestions.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlightedIdx((prev) => (prev + 1) % suggestions.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlightedIdx((prev) => (prev - 1 + suggestions.length) % suggestions.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (highlightedIdx >= 0 && highlightedIdx < suggestions.length) {
        onAnalyze(suggestions[highlightedIdx].name);
      } else {
        onAnalyze(query);
      }
    } else if (e.key === "Escape") {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-background/60 backdrop-blur-md z-50 flex items-start justify-center pt-[15vh] px-4 animate-in fade-in duration-150">
      <div 
        ref={paletteRef}
        className="w-full max-w-xl border border-border/80 bg-background/95 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[400px]"
        onKeyDown={handleKeyDown}
      >
        {/* Input box */}
        <div className="flex items-center gap-3 px-4 py-3 border-b border-border/40">
          <Search className="h-5 w-5 text-muted-foreground flex-shrink-0" />
          <Input
            autoFocus
            type="text"
            placeholder="Type a company name or ticker to analyze..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setHighlightedIdx(-1);
            }}
            className="flex-1 border-0 bg-transparent text-sm h-9 pl-0 focus-visible:ring-0 focus-visible:ring-offset-0 text-foreground"
          />
          {isSearching && <Loader2 className="h-4 w-4 animate-spin text-muted-foreground/60" />}
          <kbd className="hidden sm:inline-flex h-5 select-none items-center rounded border border-border/50 bg-muted px-1.5 font-mono text-[9px] text-muted-foreground">
            ESC
          </kbd>
        </div>

        {/* Suggestion list */}
        <div className="flex-1 overflow-y-auto p-2">
          {query.trim().length < 2 ? (
            <div className="py-8 text-center text-xs text-muted-foreground">
              Type at least 2 characters to search...
            </div>
          ) : suggestions.length === 0 && !isSearching ? (
            <div className="py-8 text-center text-xs text-muted-foreground">
              No matching public companies found.
            </div>
          ) : (
            <div className="space-y-0.5">
              {suggestions.map((item, idx) => (
                <div
                  key={`${item.symbol}-${idx}`}
                  onClick={() => onAnalyze(item.name)}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl cursor-pointer text-sm transition-colors ${
                    idx === highlightedIdx 
                      ? "bg-primary/10 text-primary font-medium" 
                      : "hover:bg-muted/50 text-foreground/90"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {item.logoUrl ? (
                      <div className="h-7 w-7 rounded bg-white flex items-center justify-center p-0.5 border border-border flex-shrink-0">
                        <img src={item.logoUrl} className="max-h-full max-w-full object-contain" />
                      </div>
                    ) : (
                      <div className="h-7 w-7 rounded bg-muted flex items-center justify-center text-[9px] font-bold text-muted-foreground flex-shrink-0">
                        {item.symbol.slice(0, 2)}
                      </div>
                    )}
                    <div className="text-left">
                      <p className="font-medium truncate max-w-[280px]">{item.name}</p>
                      <p className="text-[10px] text-muted-foreground">{item.industry}</p>
                    </div>
                  </div>
                  <Badge variant="outline" className="text-[10px] font-mono px-1.5 py-0">
                    {item.symbol}
                  </Badge>
                </div>
              ))}
            </div>
          )}
        </div>
        
        {/* Footer shortcuts */}
        <div className="px-4 py-2 border-t border-border/30 bg-muted/20 text-[10px] text-muted-foreground flex justify-between items-center">
          <div className="flex gap-2">
            <span>↑↓ Navigation</span>
            <span>↵ Select</span>
          </div>
          <span>InvestVision Command Center</span>
        </div>
      </div>
    </div>
  );
}
