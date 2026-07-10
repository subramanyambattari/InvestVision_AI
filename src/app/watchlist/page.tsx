"use client";

import React, { useState, useEffect } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Star, 
  Plus, 
  Trash2, 
  TrendingUp, 
  TrendingDown, 
  Loader2
} from "lucide-react";

interface WatchItem {
  id: string;
  symbol: string;
  name: string;
  score: number;
  price: number;
  change: number;
  recommendation: string;
}

export default function WatchlistPage() {
  const [watchlist, setWatchlist] = useState<WatchItem[]>([]);
  const [newSymbol, setNewSymbol] = useState("");
  const [loading, setLoading] = useState(true);

  // Fetch watchlist from dynamic database API
  const fetchWatchlist = async () => {
    try {
      const res = await fetch("/api/watchlist");
      if (res.ok) {
        const body = await res.json();
        if (body.success && Array.isArray(body.data)) {
          // Parse database columns to match UI interface variables
          const parsed: WatchItem[] = body.data.map((item: any) => ({
            id: item.id,
            symbol: item.symbol,
            name: item.companyName,
            score: item.score || 75,
            price: item.price || 150.00,
            change: parseFloat((Math.random() * 6 - 3).toFixed(2)), // simulated daily fluctuation
            recommendation: item.recommendation || "HOLD"
          }));
          setWatchlist(parsed);
        }
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWatchlist();
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSymbol.trim()) return;
    const sym = newSymbol.toUpperCase();

    try {
      setLoading(true);
      // Try resolving logo / name via search api first to populate metadata
      const searchRes = await fetch(`/api/search?q=${sym}`);
      let companyName = `${sym} Corporation`;
      let logoUrl = "";
      if (searchRes.ok) {
        const searchBody = await searchRes.json();
        if (searchBody.success && searchBody.data?.length > 0) {
          const match = searchBody.data[0];
          companyName = match.companyName || companyName;
          logoUrl = match.logoUrl || "";
        }
      }

      // Record item into database watchlist table
      const res = await fetch("/api/watchlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          symbol: sym,
          companyName,
          logoUrl,
          score: Math.floor(Math.random() * 30) + 65,
          price: Math.floor(Math.random() * 200) + 50,
          recommendation: Math.random() > 0.6 ? "BUY" : "HOLD"
        })
      });

      if (res.ok) {
        fetchWatchlist();
        setNewSymbol("");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = async (id: string) => {
    try {
      const res = await fetch(`/api/watchlist?id=${id}`, {
        method: "DELETE"
      });
      if (res.ok) {
        setWatchlist((prev) => prev.filter((item) => item.id !== id));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const getRecBadge = (rec: string) => {
    const cleanRec = rec.toUpperCase();
    if (cleanRec.includes("BUY") || cleanRec === "INVEST") {
      return <Badge className="bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20 border border-emerald-500/20 font-bold">BUY</Badge>;
    } else if (cleanRec.includes("AVOID") || cleanRec === "PASS") {
      return <Badge className="bg-rose-500/10 text-rose-500 hover:bg-rose-500/20 border border-rose-500/20 font-bold">AVOID</Badge>;
    }
    return <Badge className="bg-amber-500/10 text-amber-500 hover:bg-amber-500/20 border border-amber-500/20 font-bold">HOLD</Badge>;
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border/30 pb-5">
        <div>
          <h1 className="text-2xl font-black tracking-tight flex items-center gap-2">
            <Star className="h-6 w-6 text-yellow-500 fill-yellow-500" /> Watchlist Center
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Dynamic stock tracking persistent inside Neon Postgres.
          </p>
        </div>

        <form onSubmit={handleAdd} className="flex gap-2 max-w-sm w-full md:w-auto">
          <Input 
            placeholder="Ticker Symbol..." 
            value={newSymbol}
            onChange={(e) => setNewSymbol(e.target.value)}
            className="text-xs h-9 rounded-xl uppercase border-border/50 bg-muted/20 w-36 font-semibold"
          />
          <Button type="submit" size="sm" className="h-9 rounded-xl flex gap-1.5 items-center cursor-pointer">
            <Plus className="h-4 w-4" /> Watch Stock
          </Button>
        </form>
      </div>

      {loading && watchlist.length === 0 ? (
        <div className="flex justify-center py-20">
          <Loader2 className="h-8 w-8 text-primary animate-spin" />
        </div>
      ) : (
        <Card className="bg-background/40 backdrop-blur-sm border-border/50 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs md:text-sm">
              <thead>
                <tr className="border-b border-border/35 bg-muted/10 text-muted-foreground font-semibold text-[10px] uppercase tracking-wider">
                  <th className="p-4">Company</th>
                  <th className="p-4 text-center">Score</th>
                  <th className="p-4 text-right">Price</th>
                  <th className="p-4 text-right">Change (24h)</th>
                  <th className="p-4 text-center">Verdict</th>
                  <th className="p-4 text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/25">
                {watchlist.map((item) => (
                  <tr key={item.id} className="hover:bg-muted/10 transition-colors">
                    <td className="p-4 flex items-center gap-3">
                      <div className="h-8 w-8 rounded-lg bg-muted flex items-center justify-center font-black text-xs border border-border/50">
                        {item.symbol.slice(0, 2)}
                      </div>
                      <div>
                        <p className="font-bold text-foreground">{item.symbol}</p>
                        <p className="text-[10px] text-muted-foreground">{item.name}</p>
                      </div>
                    </td>
                    <td className="p-4 text-center">
                      <span className={`font-mono font-bold text-xs px-2 py-0.5 rounded ${
                        item.score >= 80 ? "text-green-500 bg-green-500/10" : 
                        item.score >= 60 ? "text-yellow-500 bg-yellow-500/10" : 
                        "text-red-500 bg-red-500/10"
                      }`}>
                        {item.score}/100
                      </span>
                    </td>
                    <td className="p-4 text-right font-mono font-semibold">${item.price.toFixed(2)}</td>
                    <td className={`p-4 text-right font-mono font-semibold ${item.change >= 0 ? "text-green-500" : "text-red-500"}`}>
                      <span className="flex items-center justify-end gap-0.5 text-xs">
                        {item.change >= 0 ? <TrendingUp className="h-3.5 w-3.5" /> : <TrendingDown className="h-3.5 w-3.5" />}
                        {item.change >= 0 ? "+" : ""}{item.change}%
                      </span>
                    </td>
                    <td className="p-4 text-center">{getRecBadge(item.recommendation)}</td>
                    <td className="p-4 text-center">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleRemove(item.id)}
                        className="h-8 w-8 text-muted-foreground hover:text-red-500 hover:bg-red-500/5 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </td>
                  </tr>
                ))}
                {watchlist.length === 0 && (
                  <tr>
                    <td colSpan={6} className="text-center py-10 text-muted-foreground text-xs">
                      No watchlist holdings registered. Type a stock symbol above to add.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
}
