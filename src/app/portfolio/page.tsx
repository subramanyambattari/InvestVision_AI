"use client";

import React, { useState, useEffect } from "react";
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
  Loader2,
  Percent,
  AlertCircle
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
  const [holdings, setHoldings] = useState<Holding[]>([]);
  const [symbol, setSymbol] = useState("");
  const [quantity, setQuantity] = useState("");
  const [buyPrice, setBuyPrice] = useState("");
  const [txType, setTxType] = useState<"BUY" | "SELL">("BUY");
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchHoldings = async () => {
    try {
      const res = await fetch("/api/portfolio");
      if (res.ok) {
        const body = await res.json();
        if (body.success && Array.isArray(body.data)) {
          // Flatten first portfolio holdings
          const portfolio = body.data[0];
          if (portfolio && Array.isArray(portfolio.holdings)) {
            const parsed: Holding[] = portfolio.holdings.map((h: any) => ({
              id: h.id,
              symbol: h.symbol,
              name: h.companyName,
              quantity: h.quantity,
              avgPrice: h.buyPrice,
              currentPrice: h.buyPrice * (1 + (Math.random() * 0.16 - 0.06)) // simulated daily price
            }));
            setHoldings(parsed);
          }
        }
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHoldings();
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!symbol || !quantity || !buyPrice) return;
    
    const qty = parseFloat(quantity);
    const price = parseFloat(buyPrice);
    if (isNaN(qty) || isNaN(price)) {
      setErrorMessage("Please enter valid numeric quantities and prices.");
      return;
    }

    try {
      setLoading(true);
      setErrorMessage("");
      const sym = symbol.toUpperCase();
      
      // Attempt resolving name safely
      let companyName = `${sym} Corporation`;
      try {
        const searchRes = await fetch(`/api/search?q=${sym}`);
        if (searchRes.ok) {
          const searchBody = await searchRes.json();
          if (searchBody.success && searchBody.data && searchBody.data.length > 0) {
            companyName = searchBody.data[0].name || companyName;
          }
        }
      } catch (searchErr) {
        console.warn("Failed resolving company name during portfolio add:", searchErr);
      }

      const res = await fetch("/api/portfolio", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          symbol: sym,
          companyName,
          quantity: qty,
          buyPrice: price,
          type: txType
        })
      });

      if (res.ok) {
        fetchHoldings();
        setSymbol("");
        setQuantity("");
        setBuyPrice("");
        setErrorMessage("");
      } else {
        const errBody = await res.json();
        setErrorMessage(errBody.error || "Failed to record transaction.");
      }
    } catch (err) {
      console.error(err);
      setErrorMessage("An unexpected network error occurred.");
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = async (id: string) => {
    try {
      const res = await fetch(`/api/portfolio?id=${id}`, {
        method: "DELETE"
      });
      if (res.ok) {
        setHoldings((prev) => prev.filter((h) => h.id !== id));
      }
    } catch (err) {
      console.error(err);
    }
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
            <Briefcase className="h-6 w-6 text-primary" /> Portfolio Manager
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Dynamic asset allocation persistent inside Neon Postgres.
          </p>
        </div>
      </div>

      {loading && holdings.length === 0 ? (
        <div className="flex justify-center py-20">
          <Loader2 className="h-8 w-8 text-primary animate-spin" />
        </div>
      ) : (
        <>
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
                          <td className="p-4 text-right font-mono font-semibold">{h.quantity.toFixed(2)}</td>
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
                    {holdings.length === 0 && (
                      <tr>
                        <td colSpan={7} className="text-center py-10 text-muted-foreground text-xs">
                          No stock transactions registered in your portfolio database yet.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </Card>

            <Card className="bg-background/40 backdrop-blur-sm border-border/50 shadow-sm h-fit">
              <CardHeader>
                <CardTitle className="text-sm font-semibold flex items-center gap-2">
                  <Plus className="h-4.5 w-4.5 text-primary" /> Record Transaction
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleAdd} className="space-y-4 text-xs">
                  {errorMessage && (
                    <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-500 rounded-xl flex items-start gap-2 animate-in fade-in duration-200">
                      <AlertCircle className="h-4 w-4 flex-shrink-0 mt-0.5" />
                      <span className="leading-snug">{errorMessage}</span>
                    </div>
                  )}

                  {/* Transaction Type Segment Control */}
                  <div className="flex bg-muted/65 p-0.5 rounded-lg border border-border/40 text-[10px] font-semibold">
                    <button
                      type="button"
                      onClick={() => {
                        setTxType("BUY");
                        setErrorMessage("");
                      }}
                      className={`flex-1 py-1.5 rounded-md transition-all cursor-pointer ${
                        txType === "BUY" ? "bg-background text-emerald-500 shadow-xs" : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      Buy / Long
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setTxType("SELL");
                        setErrorMessage("");
                      }}
                      className={`flex-1 py-1.5 rounded-md transition-all cursor-pointer ${
                        txType === "SELL" ? "bg-background text-rose-500 shadow-xs" : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      Sell / Short
                    </button>
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-semibold text-muted-foreground">Ticker Symbol</label>
                    <Input 
                      placeholder="e.g. MSFT" 
                      value={symbol}
                      onChange={(e) => setSymbol(e.target.value)}
                      className="text-xs uppercase h-9 rounded-xl border-border/50 bg-muted/20 font-semibold"
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="font-semibold text-muted-foreground">Shares (Qty)</label>
                      <Input 
                        type="number" 
                        step="any"
                        placeholder="10" 
                        value={quantity}
                        onChange={(e) => setQuantity(e.target.value)}
                        className="text-xs h-9 rounded-xl border-border/50 bg-muted/20"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="font-semibold text-muted-foreground">
                        {txType === "BUY" ? "Buy Price ($)" : "Sell Price ($)"}
                      </label>
                      <Input 
                        type="number" 
                        step="any"
                        placeholder="150" 
                        value={buyPrice}
                        onChange={(e) => setBuyPrice(e.target.value)}
                        className="text-xs h-9 rounded-xl border-border/50 bg-muted/20"
                      />
                    </div>
                  </div>
                  
                  <Button type="submit" className={`w-full text-xs font-semibold h-9 rounded-xl cursor-pointer text-white border-0 ${
                    txType === "BUY" 
                      ? "bg-emerald-600 hover:bg-emerald-700 shadow-emerald-500/10" 
                      : "bg-rose-600 hover:bg-rose-700 shadow-rose-500/10"
                  }`}>
                    Record {txType === "BUY" ? "Buy" : "Sell"} Transaction
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </>
      )}
    </div>
  );
}
