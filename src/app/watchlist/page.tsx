"use client";

import React, { useState } from "react";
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
  AlertTriangle,
  ArrowUpRight
} from "lucide-react";

interface WatchItem {
  id: string;
  symbol: string;
  name: string;
  score: number;
  price: number;
  change: number;
  recommendation: "BUY" | "HOLD" | "AVOID";
}

export default function WatchlistPage() {
  const [watchlist, setWatchlist] = useState<WatchItem[]>([
    { id: "1", symbol: "AAPL", name: "Apple Inc.", score: 82, price: 189.30, change: 1.25, recommendation: "BUY" },
    { id: "2", symbol: "TSLA", name: "Tesla Inc.", score: 68, price: 242.80, change: -2.40, recommendation: "HOLD" },
    { id: "3", symbol: "NVDA", name: "NVIDIA Corp.", score: 94, price: 122.50, change: 4.80, recommendation: "BUY" },
    { id: "4", symbol: "INTC", name: "Intel Corp.", score: 45, price: 34.20, change: -0.85, recommendation: "AVOID" }
  ]);
  const [newSymbol, setNewSymbol] = useState("");

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSymbol.trim()) return;
    const sym = newSymbol.toUpperCase();
    
    // Create simulated data for new watched stock
    const item: WatchItem = {
      id: Date.now().toString(),
      symbol: sym,
      name: `${sym} Corporation`,
      score: Math.floor(Math.random() * 50) + 45,
      price: Math.floor(Math.random() * 300) + 20,
      change: parseFloat((Math.random() * 8 - 4).toFixed(2)),
      recommendation: Math.random() > 0.6 ? "BUY" : Math.random() > 0.3 ? "HOLD" : "AVOID"
    };
    
    setWatchlist((prev) => [...prev, item]);
    setNewSymbol("");
  };

  const handleRemove = (id: string) => {
    setWatchlist((prev) => prev.filter((item) => item.id !== id));
  };

  const getRecBadge = (rec: "BUY" | "HOLD" | "AVOID") => {
    switch (rec) {
      case "BUY":
        return <Badge className="bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20 border border-emerald-500/20 font-bold">BUY</Badge>;
      case "HOLD":
        return <Badge className="bg-amber-500/10 text-amber-500 hover:bg-amber-500/20 border border-amber-500/20 font-bold">HOLD</Badge>;
      case "AVOID":
        return <Badge className="bg-rose-500/10 text-rose-500 hover:bg-rose-500/20 border border-rose-500/20 font-bold">AVOID</Badge>;
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border/30 pb-5">
        <div>
          <h1 className="text-2xl font-black tracking-tight flex items-center gap-2">
            <Star className="h-6 w-6 text-yellow-500 fill-yellow-500" /> Watchlist Performance
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Monitor real-time ticker signals, AI recommendation badges, and daily momentum triggers.
          </p>
        </div>

        {/* Add Symbol Input Form */}
        <form onSubmit={handleAdd} className="flex gap-2 max-w-sm w-full md:w-auto">
          <Input 
            placeholder="Symbol (e.g. MSFT)" 
            value={newSymbol}
            onChange={(e) => setNewSymbol(e.target.value)}
            className="text-xs h-9 rounded-xl uppercase border-border/50 bg-muted/20 w-36"
          />
          <Button type="submit" size="sm" className="h-9 rounded-xl flex gap-1.5 items-center cursor-pointer">
            <Plus className="h-4 w-4" /> Add Holdings
          </Button>
        </form>
      </div>

      {/* Watchlist Grid Table */}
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
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
