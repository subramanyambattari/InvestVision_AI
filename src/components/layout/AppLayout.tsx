"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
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
  Loader2,
  Briefcase,
  Star,
  Newspaper,
  ShieldAlert,
  Landmark,
  Settings,
  Bell,
  MessageSquare,
  LogOut
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { useInvestStore } from "@/store/useInvestStore";
import { Navbar } from "./Navbar";
import { DashboardSkeleton } from "@/components/dashboard/DashboardSkeleton";

export function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  
  // Sidebar open/collapsed state (desktop)
  const [sidebarOpen, setSidebarOpen] = useState(true);
  // Mobile drawer open state
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  // Command palette state
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  // Right side Drawers
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [copilotOpen, setCopilotOpen] = useState(false);
  
  const { data: session, status } = useSession();
  const { history, fetchHistory, setCurrentAnalysis, analyzeCompany, isLoading, userProfile, preferences, logout, updatePreferences, isLoggedIn, isLoggingOut } = useInvestStore();

  // Sync session state to Zustand store
  useEffect(() => {
    if (status === "authenticated" && session?.user) {
      useInvestStore.getState().loginUser({
        name: session.user.name || "Authenticated User",
        email: session.user.email || "",
        role: "Lead Investment Analyst"
      });
    } else if (status === "unauthenticated") {
      useInvestStore.setState({ isLoggedIn: false });
    }
  }, [session, status]);

  // Redirect to login if not authenticated
  useEffect(() => {
    // Prevent redirecting while next-auth session is loading
    if (status === "loading") return;
    const publicRoutes = ["/login", "/signup", "/forgot-password", "/"];
    const isPublic = publicRoutes.includes(pathname);
    if (!isLoggedIn && !isPublic && !isLoggingOut) {
      router.push("/login");
    }
  }, [isLoggedIn, pathname, router, status, isLoggingOut]);

  // Redirect to dashboard if logged in and on auth/landing pages
  useEffect(() => {
    if (status === "loading") return;
    const authPages = ["/login", "/signup", "/forgot-password", "/"];
    if (isLoggedIn && authPages.includes(pathname)) {
      router.push("/dashboard");
    }
  }, [isLoggedIn, pathname, router, status]);

  // Dynamic theme and style settings engine
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("no-transitions");

    root.classList.remove("light", "dark", "glassmorphic");
    if (preferences?.theme === "light") {
      root.classList.add("light");
    } else if (preferences?.theme === "glassmorphic") {
      root.classList.add("dark", "glassmorphic");
    } else {
      root.classList.add("dark");
    }

    if (preferences?.glassmorphism) {
      root.classList.add("glass-borders-active");
    } else {
      root.classList.remove("glass-borders-active");
    }

    // Force layout reflow
    void root.offsetHeight;

    setTimeout(() => {
      root.classList.remove("no-transitions");
    }, 0);
  }, [preferences?.theme, preferences?.glassmorphism]);

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2) || "SB";
  };

  // Load history on mount to feed the sidebar "Recent Analyses" list
  useEffect(() => {
    if (isLoggedIn) {
      fetchHistory();
    }
  }, [fetchHistory, isLoggedIn]);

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

  const handleRecentClick = (analysis: any) => {
    setCurrentAnalysis(analysis);
    router.push("/dashboard");
    setMobileOpen(false);
  };

  const recentAnalyses = Array.isArray(history) ? history.slice(0, 5) : [];

  const publicRoutes = ["/login", "/signup", "/forgot-password", "/"];
  const isPublicLayout = publicRoutes.includes(pathname);

  if (isPublicLayout) {
    return <div className="min-h-screen w-full bg-background overflow-hidden relative">{children}</div>;
  }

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
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          <SidebarLink 
            href="/dashboard" 
            icon={<LayoutDashboard className="h-4 w-4" />} 
            label="Dashboard" 
            active={pathname === "/dashboard"} 
            collapsed={!sidebarOpen} 
          />
          <SidebarLink 
            href="/research" 
            icon={<Sparkles className="h-4 w-4" />} 
            label="AI Research" 
            active={pathname === "/research"} 
            collapsed={!sidebarOpen} 
          />
          <SidebarLink 
            href="/screener" 
            icon={<Search className="h-4 w-4" />} 
            label="Market Scanner" 
            active={pathname === "/screener"} 
            collapsed={!sidebarOpen} 
          />
          <SidebarLink 
            href="/portfolio" 
            icon={<Briefcase className="h-4 w-4" />} 
            label="Portfolio" 
            active={pathname === "/portfolio"} 
            collapsed={!sidebarOpen} 
          />
          <SidebarLink 
            href="/watchlist" 
            icon={<Star className="h-4 w-4" />} 
            label="Watchlist" 
            active={pathname === "/watchlist"} 
            collapsed={!sidebarOpen} 
          />
          <SidebarLink 
            href="/news" 
            icon={<Newspaper className="h-4 w-4" />} 
            label="News Intelligence" 
            active={pathname === "/news"} 
            collapsed={!sidebarOpen} 
          />
          <SidebarLink 
            href="/risk" 
            icon={<ShieldAlert className="h-4 w-4" />} 
            label="Risk Center" 
            active={pathname === "/risk"} 
            collapsed={!sidebarOpen} 
          />
          <SidebarLink 
            href="/statements" 
            icon={<Landmark className="h-4 w-4" />} 
            label="Financials" 
            active={pathname === "/statements"} 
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
            href="/settings" 
            icon={<Settings className="h-4 w-4" />} 
            label="Settings" 
            active={pathname === "/settings"} 
            collapsed={!sidebarOpen} 
          />

          {/* Recent analyses section */}
          {sidebarOpen && recentAnalyses.length > 0 && (
            <div className="pt-6 space-y-2">
              <span className="text-[10px] font-semibold text-muted-foreground/60 uppercase tracking-wider px-3">
                Recent Analyses
              </span>
              <div className="space-y-1">
                {recentAnalyses.map((analysis) => {
                  const displayTicker = analysis.ticker || "ST";
                  return (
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
                            {displayTicker.slice(0, 2)}
                          </div>
                        )}
                        <span className="truncate">{analysis.companyName}</span>
                      </div>
                      <span className="text-[10px] font-mono opacity-0 group-hover:opacity-100 transition-opacity bg-background px-1.5 py-0.5 rounded border border-border">
                        {displayTicker}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </nav>

        {/* Sidebar Footer / Profile Info */}
        <div className="p-4 border-t border-border/30 bg-muted/10">
          <div className="flex items-center justify-between gap-1">
            {sidebarOpen ? (
              <>
                <div className="flex items-center gap-2 overflow-hidden">
                  <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-purple-500 to-pink-500 flex items-center justify-center text-white text-xs font-bold font-mono flex-shrink-0">
                    {getInitials(userProfile.name)}
                  </div>
                  <div className="text-left overflow-hidden">
                    <p className="text-xs font-semibold truncate max-w-[100px]">{userProfile.name}</p>
                    <p className="text-[9px] text-muted-foreground/80 truncate max-w-[100px]">{userProfile.role}</p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => {
                    logout(router);
                    signOut({ callbackUrl: "/" });
                  }}
                  className="h-7 w-7 text-muted-foreground hover:text-red-500 hover:bg-red-500/10 cursor-pointer flex-shrink-0"
                >
                  <LogOut className="h-3.5 w-3.5" />
                </Button>
              </>
            ) : (
              <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-purple-500 to-pink-500 flex items-center justify-center text-white text-xs font-bold font-mono mx-auto">
                {getInitials(userProfile.name)}
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* 2. Desktop Workspace Panel with Header */}
      <div className="flex flex-col flex-1 min-w-0 h-screen">
        {/* Top Header Bar for Desktop & Mobile */}
        <header className="h-16 border-b border-border/40 bg-background/80 backdrop-blur-md sticky top-0 flex items-center justify-between px-4 md:px-8 z-20 flex-shrink-0">
          <div className="flex items-center gap-4 flex-shrink-0">
            {/* Mobile menu trigger */}
            <Button
              variant="outline"
              size="sm"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden h-8 text-xs font-medium cursor-pointer"
            >
              Menu
            </Button>
            <div className="hidden md:block text-xs font-medium text-muted-foreground">
              Workspace / <span className="text-foreground capitalize">{pathname.replace("/", "") || "Home"}</span>
            </div>
          </div>

          {/* Central Header Search Bar Trigger */}
          <div className="hidden md:flex flex-1 max-w-md mx-6">
            <Button
              variant="outline"
              onClick={() => setCommandPaletteOpen(true)}
              className="w-full h-9 justify-start text-muted-foreground text-xs font-normal border-border/50 bg-muted/20 hover:bg-muted/40 transition-all rounded-xl cursor-pointer"
            >
              <Search className="h-4 w-4 mr-2" />
              <span>Search stocks, tickers or metrics...</span>
              <kbd className="ml-auto pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border border-border bg-background px-1.5 font-mono text-[9px] font-medium text-muted-foreground shadow-sm">
                Ctrl K
              </kbd>
            </Button>
          </div>

          <div className="flex items-center gap-3">
            {/* Notifications Bell Icon */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setNotificationsOpen(true)}
              className="h-9 w-9 text-muted-foreground hover:text-foreground relative cursor-pointer"
            >
              <Bell className="h-4.5 w-4.5" />
              <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-red-500 animate-pulse" />
            </Button>

            {/* Quick Theme Toggle Button */}
            <Button
              variant="outline"
              size="icon"
              onClick={() => {
                const newTheme = preferences?.theme === "light" ? "dark" : "light";
                const root = document.documentElement;
                
                root.classList.add("no-transitions");
                root.classList.remove("light", "dark", "glassmorphic");
                if (newTheme === "light") {
                  root.classList.add("light");
                } else {
                  root.classList.add("dark");
                }
                
                void root.offsetHeight;
                updatePreferences({ theme: newTheme });
                
                setTimeout(() => {
                  root.classList.remove("no-transitions");
                }, 0);
              }}
              className="h-9 w-9 rounded-xl border-border/50 bg-background hover:bg-muted/30 cursor-pointer flex items-center justify-center text-muted-foreground hover:text-foreground flex-shrink-0"
              title={preferences?.theme === "light" ? "Switch to Dark Mode" : "Switch to Light Mode"}
            >
              {preferences?.theme === "light" ? (
                <Moon className="h-4 w-4" />
              ) : (
                <Sun className="h-4 w-4" />
              )}
            </Button>

            {/* Copilot conversational toggle */}
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCopilotOpen(true)}
              className="h-9 px-3 text-xs font-semibold rounded-xl border-border/50 bg-background hover:bg-muted/30 flex gap-2 items-center cursor-pointer flex-shrink-0"
            >
              <MessageSquare className="h-4 w-4" /> InvestVision Analyst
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

              <div className="space-y-3 flex-1 overflow-y-auto">
                <Link
                  href="/dashboard"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-3 text-base font-medium p-2.5 rounded-lg hover:bg-muted/80"
                >
                  <LayoutDashboard className="h-5 w-5" /> Dashboard
                </Link>
                <Link
                  href="/research"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-3 text-base font-medium p-2.5 rounded-lg hover:bg-muted/80"
                >
                  <Sparkles className="h-5 w-5" /> AI Research
                </Link>
                <Link
                  href="/screener"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-3 text-base font-medium p-2.5 rounded-lg hover:bg-muted/80"
                >
                  <Search className="h-5 w-5" /> Market Scanner
                </Link>
                <Link
                  href="/portfolio"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-3 text-base font-medium p-2.5 rounded-lg hover:bg-muted/80"
                >
                  <Briefcase className="h-5 w-5" /> Portfolio
                </Link>
                <Link
                  href="/watchlist"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-3 text-base font-medium p-2.5 rounded-lg hover:bg-muted/80"
                >
                  <Star className="h-5 w-5" /> Watchlist
                </Link>
                <Link
                  href="/news"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-3 text-base font-medium p-2.5 rounded-lg hover:bg-muted/80"
                >
                  <Newspaper className="h-5 w-5" /> News Intelligence
                </Link>
                <Link
                  href="/risk"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-3 text-base font-medium p-2.5 rounded-lg hover:bg-muted/80"
                >
                  <ShieldAlert className="h-5 w-5" /> Risk Center
                </Link>
                <Link
                  href="/statements"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-3 text-base font-medium p-2.5 rounded-lg hover:bg-muted/80"
                >
                  <Landmark className="h-5 w-5" /> Financials
                </Link>
                <Link
                  href="/history"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-3 text-base font-medium p-2.5 rounded-lg hover:bg-muted/80"
                >
                  <History className="h-5 w-5" /> History
                </Link>
                <Link
                  href="/settings"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-3 text-base font-medium p-2.5 rounded-lg hover:bg-muted/80"
                >
                  <Settings className="h-5 w-5" /> Settings
                </Link>
              </div>

              <div className="border-t border-border/40 pt-4 flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold font-mono">
                  {getInitials(userProfile.name)}
                </div>
                <div className="text-left">
                  <p className="text-sm font-semibold">{userProfile.name}</p>
                  <p className="text-xs text-muted-foreground">{userProfile.role}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 3. Main Workspace Area */}
        <main className="flex-1 overflow-y-auto px-4 py-6 md:px-8 md:py-8">
          {isLoading ? (
            <DashboardSkeleton />
          ) : (
            children
          )}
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

      {/* 5. Notification Right Drawer slide-out */}
      <NotificationDrawer isOpen={notificationsOpen} onClose={() => setNotificationsOpen(false)} />

      {/* 6. AI Copilot Right Drawer slide-out */}
      <CopilotDrawer isOpen={copilotOpen} onClose={() => setCopilotOpen(false)} />
    </div>
  );
}

// Side drawers implementation
function NotificationDrawer({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { history, preferences } = useInvestStore();
  if (!isOpen) return null;

  const threshold = preferences?.scoreAlertThreshold ?? 70;
  
  // Create dynamic alerts from scanning history
  const alertsList = history.map((h) => {
    const isBelow = h.investmentScore < threshold;
    return {
      id: h.id,
      title: isBelow ? "Under-Threshold Alert" : "Target Score Met",
      color: isBelow ? "text-rose-500" : "text-emerald-500",
      bgClass: isBelow ? "border-rose-500/20 bg-rose-500/5 animate-in fade-in" : "border-emerald-500/20 bg-emerald-500/5 animate-in fade-in",
      time: "Recent scan",
      primaryText: `${h.companyName} (${h.symbol})`,
      subText: isBelow 
        ? `Investment Score of ${h.investmentScore}/100 falls below your active threshold of ${threshold}/100.`
        : `Investment Score of ${h.investmentScore}/100 successfully meets your active threshold of ${threshold}/100.`
    };
  });

  return (
    <div className="fixed inset-0 z-50 flex justify-end animate-in fade-in duration-200">
      <div className="absolute inset-0 bg-background/40 backdrop-blur-xs" onClick={onClose} />
      <div className="relative w-full max-w-sm border-l border-border bg-background/95 backdrop-blur-xl h-full shadow-2xl flex flex-col p-6 animate-in slide-in-from-right duration-300">
        <div className="flex items-center justify-between border-b border-border/40 pb-4 mb-6">
          <div className="flex items-center gap-2">
            <Bell className="h-5 w-5 text-primary" />
            <h3 className="font-semibold text-base">Alerts Center</h3>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose} className="h-8 w-8 cursor-pointer">
            <X className="h-4 w-4" />
          </Button>
        </div>
        <div className="flex-1 space-y-4 overflow-y-auto pr-1">
          {alertsList.map((a) => (
            <div key={a.id} className={`p-3.5 rounded-xl border space-y-1 transition-all ${a.bgClass}`}>
              <div className="flex justify-between items-start">
                <span className={`text-[10px] uppercase font-bold tracking-wider ${a.color}`}>{a.title}</span>
                <span className="text-[9px] text-muted-foreground">{a.time}</span>
              </div>
              <p className="text-xs font-semibold text-foreground">{a.primaryText}</p>
              <p className="text-[10px] text-muted-foreground/80 leading-relaxed">{a.subText}</p>
            </div>
          ))}
          {alertsList.length === 0 && (
            <p className="text-center py-20 text-xs text-muted-foreground">
              No recent scans found to generate score alerts.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

function CopilotDrawer({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [messages, setMessages] = useState<Array<{ sender: "user" | "bot"; text: string }>>([
    { sender: "bot", text: "Hello! I am your InvestVision Analyst. Ask me any questions about stock financials, competitor analysis, or report data. How can I help you today?" }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const { currentAnalysis } = useInvestStore();

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userText = inputValue;
    setMessages((prev) => [...prev, { sender: "user", text: userText }]);
    setInputValue("");
    setIsTyping(true);

    try {
      const response = await fetch("/api/copilot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userText,
          history: messages,
          context: currentAnalysis
        })
      });

      if (response.ok) {
        const data = await response.json();
        if (data.success && data.data?.text) {
          setMessages((prev) => [...prev, { sender: "bot", text: data.data.text }]);
          return;
        }
      }
      throw new Error("Failed response");
    } catch (err) {
      setMessages((prev) => [...prev, { sender: "bot", text: "Apologies, I encountered an error connecting to my LLM backend. Please check your Groq API key configuration." }]);
    } finally {
      setIsTyping(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end animate-in fade-in duration-200">
      <div className="absolute inset-0 bg-background/40 backdrop-blur-xs" onClick={onClose} />
      <div className="relative w-full max-w-md border-l border-border bg-background/95 backdrop-blur-xl h-full shadow-2xl flex flex-col p-6 animate-in slide-in-from-right duration-300">
        <div className="flex items-center justify-between border-b border-border/40 pb-4 mb-4">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary animate-pulse" />
            <h3 className="font-semibold text-base">InvestVision Analyst</h3>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose} className="h-8 w-8 cursor-pointer">
            <X className="h-4 w-4" />
          </Button>
        </div>

        {currentAnalysis && (
          <div className="mb-4 p-2.5 rounded-lg bg-primary/5 border border-primary/10 text-[10px] text-muted-foreground flex justify-between items-center">
            <span>Context Stock: <strong className="text-foreground">{currentAnalysis.companyName} ({currentAnalysis.ticker})</strong></span>
            <Badge className="text-[8px] h-4 bg-primary/10 text-primary">{currentAnalysis.recommendation}</Badge>
          </div>
        )}

        <div className="flex-1 space-y-4 overflow-y-auto p-2 mb-4 scrollbar-thin">
          {messages.map((m, idx) => (
            <div key={idx} className={`flex flex-col ${m.sender === "user" ? "items-end" : "items-start"}`}>
              <div className={`max-w-[85%] p-3 rounded-2xl text-xs leading-relaxed ${
                m.sender === "user" 
                  ? "bg-primary text-primary-foreground rounded-tr-none" 
                  : "bg-muted/60 text-foreground rounded-tl-none border border-border/40"
              }`}>
                {m.text}
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex flex-col items-start animate-pulse">
              <div className="max-w-[85%] p-3 rounded-2xl text-xs leading-relaxed bg-muted/60 text-muted-foreground rounded-tl-none border border-border/40 flex items-center gap-1.5">
                <Loader2 className="h-3 w-3 animate-spin text-primary" />
                <span>Analyst is thinking...</span>
              </div>
            </div>
          )}
        </div>

        <form onSubmit={handleSend} className="flex gap-2 border-t border-border/40 pt-4 flex-shrink-0">
          <Input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Ask InvestVision Analyst a question..."
            className="flex-1 text-xs h-9 rounded-xl border-border/50 bg-muted/20"
          />
          <Button type="submit" size="sm" className="h-9 px-4 rounded-xl cursor-pointer">
            Send
          </Button>
        </form>
      </div>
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
        onAnalyze(suggestions[highlightedIdx].symbol);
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
                  onClick={() => onAnalyze(item.symbol)}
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
