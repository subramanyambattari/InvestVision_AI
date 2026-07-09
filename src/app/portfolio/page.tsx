"use client";

import React, { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Briefcase, 
  Plus, 
  Trash2, 
  TrendingUp, 
  TrendingDown,
  DollarSign,
  PieChart,
  Percent
} from "lucide-react";

interface Holding {
  id: string;
  symbol: string;
  name: string;
  quantity: number;
  avgPrice: number;
  currentPrice: number;
}

export default function PortfolioPage() {
  const [holdings, setHoldings] = useState<Holding[]>([
    { id: "1", symbol: "AAPL", name: "Apple Inc.", quantity: 15, avgPrice: 175.50, currentPrice: 189.30 },
    { id: "2", symbol: "NVDA", name: "NVIDIA Corp.", quantity: 40, avgPrice: 110.00, currentPrice: 122.50 },
    { id: "3", symbol: "MSFT", name: "Microsoft Corp.", quantity: 10, avgPrice: 390.20, currentPrice: 415.50 }
  ]);
  const [symbol, setSymbol] = useState("");
  const [quantity, setQuantity] = useState("");
  const [buyPrice, setBuyPrice] = useState("");

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!symbol || !quantity || !buyPrice) return;
    
    const qty = parseFloat(quantity);
    const price = parseFloat(buyPrice);
    if (isNaN(qty) || isNaN(price)) return;

    const sym = symbol.toUpperCase();
    const item: Holding = {
      id: Date.now().toString(),
      symbol: sym,
      name: `${sym} Corporation`,
      quantity: qty,
      avgPrice: price,
      currentPrice: price * (1 + (Math.random() * 0.2 - 0.08)) // simulated current price
    };

    setHoldings((prev) => [...prev, item]);
    setSymbol("");
    setQuantity("");
    setBuyPrice("");
  };

  const handleRemove = (id: string) => {
    setHoldings((prev) => prev.filter((h) => h.id !== id));
  };

  // Calculations
  const totalCost = holdings.reduce((acc, curr) => acc + (curr.quantity * curr.avgPrice), 0);
  const currentValue = holdings.reduce((acc, curr) => acc + (curr.quantity * curr.currentPrice), 0);
  const totalProfit = currentValue - totalCost;
  const roi = totalCost > 0 ? (totalProfit / totalCost) * 100 : 0;

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border/30 pb-5">
        <div>
          <h1 className="text-2xl font-black tracking-tight flex items-center gap-2">
            <Briefcase className="h-6 w-6 text-primary" /> Portfolio Performance
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Track virtual equity holdings, verify weighted returns, and monitor total assets.
          </p>
        </div>
      </div>

      {/* KPI Cards Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-background/40 border-border/50">
          <CardContent className="p-5 flex items-center justify-between">
            <div>
              <p className="text-[10px] uppercase font-bold text-muted-foreground">Total Invested</p>
              <p className="text-xl font-bold font-mono mt-1">${totalCost.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</p>
            </div>
            <div className="p-2 rounded-xl bg-muted/60 text-muted-foreground"><DollarSign className="h-4.5 w-4.5" /></div>
          </CardContent>
        </Card>
        
        <Card className="bg-background/40 border-border/50">
          <CardContent className="p-5 flex items-center justify-between">
            <div>
              <p className="text-[10px] uppercase font-bold text-muted-foreground">Current Value</p>
              <p className="text-xl font-bold font-mono mt-1">${currentValue.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</p>
            </div>
            <div className="p-2 rounded-xl bg-primary/10 text-primary"><TrendingUp className="h-4.5 w-4.5" /></div>
          </CardContent>
        </Card>

        <Card className="bg-background/40 border-border/50">
          <CardContent className="p-5 flex items-center justify-between">
            <div>
              <p className="text-[10px] uppercase font-bold text-muted-foreground">Total Gain / Loss</p>
              <p className={`text-xl font-bold font-mono mt-1 ${totalProfit >= 0 ? "text-green-500" : "text-red-500"}`}>
                ${totalProfit.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}
              </p>
            </div>
            <div className={`p-2 rounded-xl ${totalProfit >= 0 ? "bg-green-500/10 text-green-500" : "bg-red-500/10 text-red-500"}`}>
              {totalProfit >= 0 ? <TrendingUp className="h-4.5 w-4.5" /> : <TrendingDown className="h-4.5 w-4.5" />}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-background/40 border-border/50">
          <CardContent className="p-5 flex items-center justify-between">
            <div>
              <p className="text-[10px] uppercase font-bold text-muted-foreground">Portfolio ROI</p>
              <p className={`text-xl font-bold font-mono mt-1 ${roi >= 0 ? "text-green-500" : "text-red-500"}`}>
                {roi.toFixed(2)}%
              </p>
            </div>
            <div className="p-2 rounded-xl bg-muted/60 text-muted-foreground"><Percent className="h-4.5 w-4.5" /></div>
          </CardContent>
        </Card>
      </div>

      {/* Grid: Form & List */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Ledger Table */}
        <Card className="lg:col-span-2 bg-background/40 backdrop-blur-sm border-border/50 overflow-hidden shadow-sm">
          <CardHeader>
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <Briefcase className="h-4 w-4 text-primary" /> Active Stock Holdings
            </CardTitle>
          </CardHeader>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs md:text-sm">
              <thead>
                <tr className="border-b border-border/30 bg-muted/10 text-muted-foreground font-semibold text-[9px] uppercase tracking-wider">
                  <th className="p-4">Asset</th>
                  <th className="p-4 text-right">Shares</th>
                  <th className="p-4 text-right">Avg Cost</th>
                  <th className="p-4 text-right">Current Price</th>
                  <th className="p-4 text-right">Total Cost</th>
                  <th className="p-4 text-right">Gain/Loss</th>
                  <th className="p-4 text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/25">
                {holdings.map((h) => {
                  const cost = h.quantity * h.avgPrice;
                  const val = h.quantity * h.currentPrice;
                  const profit = val - cost;
                  const profitPct = cost > 0 ? (profit / cost) * 100 : 0;

                  return (
                    <tr key={h.id} className="hover:bg-muted/10 transition-colors">
                      <td className="p-4 font-bold text-foreground">{h.symbol}</td>
                      <td className="p-4 text-right font-mono font-semibold">{h.quantity}</td>
                      <td className="p-4 text-right font-mono">${h.avgPrice.toFixed(2)}</td>
                      <td className="p-4 text-right font-mono">${h.currentPrice.toFixed(2)}</td>
                      <td className="p-4 text-right font-mono">${cost.toFixed(2)}</td>
                      <td className={`p-4 text-right font-mono font-semibold ${profit >= 0 ? "text-green-500" : "text-red-500"}`}>
                        {profit >= 0 ? "+" : ""}{profit.toFixed(2)} ({profitPct.toFixed(1)}%)
                      </td>
                      <td className="p-4 text-center">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleRemove(h.id)}
                          className="h-8 w-8 text-muted-foreground hover:text-red-500 cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Transaction Input Panel */}
        <Card className="bg-background/40 backdrop-blur-sm border-border/50 shadow-sm h-fit">
          <CardHeader>
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <Plus className="h-4.5 w-4.5 text-primary" /> Add Holding Transaction
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleAdd} className="space-y-4 text-xs">
              <div className="space-y-1.5">
                <label className="font-semibold text-muted-foreground">Ticker Symbol</label>
                <Input 
                  placeholder="e.g. MSFT" 
                  value={symbol}
                  onChange={(e) => setSymbol(e.target.value)}
                  className="text-xs uppercase h-9 rounded-xl border-border/50 bg-muted/20"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="font-semibold text-muted-foreground">Shares (Qty)</label>
                  <Input 
                    type="number" 
                    placeholder="10" 
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    className="text-xs h-9 rounded-xl border-border/50 bg-muted/20"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="font-semibold text-muted-foreground">Buy Price ($)</label>
                  <Input 
                    type="number" 
                    placeholder="150" 
                    value={buyPrice}
                    onChange={(e) => setBuyPrice(e.target.value)}
                    className="text-xs h-9 rounded-xl border-border/50 bg-muted/20"
                  />
                </div>
              </div>
              <Button type="submit" className="w-full text-xs font-semibold h-9 rounded-xl cursor-pointer">
                Record Transaction
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
