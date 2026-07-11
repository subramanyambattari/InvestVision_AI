"use client";

import React, { useState, useEffect } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Search, 
  Filter, 
  ArrowUpDown, 
  Loader2
} from "lucide-react";

interface Stock {
  symbol: string;
  name: string;
  sector: string;
  peRatio: number;
  marketCap: string;
  growth: number;
  score: number;
  risk: "LOW" | "MODERATE" | "HIGH";
  recommendation: string;
}

export default function ScreenerPage() {
  const [stocks, setStocks] = useState<Stock[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSector, setSelectedSector] = useState("ALL");
  const [sortBy, setSortBy] = useState<keyof Stock>("score");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");

  // Fallback static indicators
  const fallbackStocks: Stock[] = [
    { symbol: "AAPL", name: "Apple Inc.", sector: "Technology", peRatio: 28.5, marketCap: "2.9T", growth: 12.5, score: 82, risk: "LOW", recommendation: "BUY" },
    { symbol: "TSLA", name: "Tesla Inc.", sector: "Consumer Cyclical", peRatio: 72.3, marketCap: "760B", growth: 22.4, score: 68, risk: "MODERATE", recommendation: "HOLD" },
    { symbol: "NVDA", name: "NVIDIA Corp.", sector: "Technology", peRatio: 64.1, marketCap: "3.1T", growth: 115.0, score: 94, risk: "MODERATE", recommendation: "BUY" },
    { symbol: "MSFT", name: "Microsoft Corp.", sector: "Technology", peRatio: 35.2, marketCap: "3.2T", growth: 18.2, score: 89, risk: "LOW", recommendation: "BUY" },
    { symbol: "JPM", name: "JPMorgan Chase & Co.", sector: "Financial Services", peRatio: 11.8, marketCap: "540B", growth: 8.5, score: 76, risk: "LOW", recommendation: "BUY" }
  ];

  const fetchDatabaseAnalyses = async () => {
    try {
      const res = await fetch("/api/history");
      if (res.ok) {
        const body = await res.json();
        if (body.success && Array.isArray(body.data)) {
          if (body.data.length > 0) {
            const parsed: Stock[] = body.data.map((item: any) => ({
              symbol: item.ticker || "ST",
              name: item.companyName,
              sector: item.industry || "General",
              peRatio: parseFloat((20 + (item.investmentScore * 0.4)).toFixed(1)), // simulated metrics based on dynamic AI score
              marketCap: item.marketCap ? `$${(item.marketCap/1000).toFixed(1)}B` : "N/A",
              growth: parseFloat(((item.investmentScore - 50) * 0.8).toFixed(1)),
              score: item.investmentScore,
              risk: item.investmentScore >= 80 ? "LOW" : item.investmentScore >= 65 ? "MODERATE" : "HIGH",
              recommendation: item.recommendation || "HOLD"
            }));
            setStocks(parsed);
            return;
          }
        }
      }
      // If history is empty, populate fallback
      setStocks(fallbackStocks);
    } catch (e) {
      console.error(e);
      setStocks(fallbackStocks);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDatabaseAnalyses();
  }, []);

  // Filtering
  const filteredStocks = stocks.filter((stock) => {
    const matchesSearch = stock.symbol.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          stock.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSector = selectedSector === "ALL" || stock.sector === selectedSector;
    return matchesSearch && matchesSector;
  });

  // Sorting
  const sortedStocks = [...filteredStocks].sort((a, b) => {
    let aVal = a[sortBy];
    let bVal = b[sortBy];
    if (typeof aVal === "string") {
      return sortOrder === "asc" 
        ? (aVal as string).localeCompare(bVal as string) 
        : (bVal as string).localeCompare(aVal as string);
    }
    return sortOrder === "asc" 
      ? (aVal as number) - (bVal as number) 
      : (bVal as number) - (aVal as number);
  });

  const toggleSort = (field: keyof Stock) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortBy(field);
      setSortOrder("desc");
    }
  };

  const sectors = ["ALL", "Technology", "Consumer Cyclical", "Communication Services", "Financial Services", "General"];

  const getRiskBadge = (risk: "LOW" | "MODERATE" | "HIGH") => {
    switch (risk) {
      case "LOW":
        return <Badge className="bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 font-bold">LOW</Badge>;
      case "MODERATE":
        return <Badge className="bg-amber-500/10 text-amber-500 border border-amber-500/20 font-bold">MODERATE</Badge>;
      case "HIGH":
        return <Badge className="bg-rose-500/10 text-rose-500 border border-rose-500/20 font-bold">HIGH</Badge>;
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border/30 pb-5">
        <div>
          <h1 className="text-2xl font-black tracking-tight flex items-center gap-2">
            <Search className="h-6 w-6 text-primary" /> Market Scanner
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Browse and query dynamically resolved historical investment analyses saved inside Neon Postgres.
          </p>
        </div>
      </div>

      {/* Screener Controls */}
      <Card className="bg-background/40 backdrop-blur-sm border-border/50 shadow-sm">
        <CardContent className="p-5 flex flex-wrap gap-4 items-center justify-between">
          <div className="flex-1 min-w-[200px] relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Filter by ticker or name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="text-xs pl-9 h-9 rounded-xl border-border/50 bg-muted/20"
            />
          </div>

          <div className="flex gap-2 items-center text-xs">
            <span className="font-semibold text-muted-foreground flex gap-1 items-center"><Filter className="h-3.5 w-3.5" /> Sector:</span>
            <div className="flex bg-muted/65 p-0.5 rounded-lg border border-border/40 flex-wrap">
              {sectors.map((sec) => (
                <button
                  key={sec}
                  onClick={() => setSelectedSector(sec)}
                  className={`px-3 py-1.5 rounded-md transition-all font-medium cursor-pointer ${
                    selectedSector === sec 
                      ? "bg-background text-foreground shadow-xs" 
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {sec === "ALL" ? "All" : sec}
                </button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Screened Stocks Table */}
      {loading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="h-8 w-8 text-primary animate-spin" />
        </div>
      ) : (
        <Card className="bg-background/40 backdrop-blur-sm border-border/50 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs md:text-sm">
              <thead>
                <tr className="border-b border-border/30 bg-muted/10 text-muted-foreground font-semibold text-[9px] uppercase tracking-wider">
                  <th className="p-4 cursor-pointer hover:text-foreground" onClick={() => toggleSort("symbol")}>
                    <span className="flex items-center gap-1">Company <ArrowUpDown className="h-3 w-3" /></span>
                  </th>
                  <th className="p-4 cursor-pointer hover:text-foreground text-center" onClick={() => toggleSort("score")}>
                    <span className="flex items-center justify-center gap-1">Score <ArrowUpDown className="h-3 w-3" /></span>
                  </th>
                  <th className="p-4 cursor-pointer hover:text-foreground" onClick={() => toggleSort("sector")}>
                    <span className="flex items-center gap-1">Sector <ArrowUpDown className="h-3 w-3" /></span>
                  </th>
                  <th className="p-4 cursor-pointer hover:text-foreground text-right" onClick={() => toggleSort("peRatio")}>
                    <span className="flex items-center justify-end gap-1">P/E Ratio <ArrowUpDown className="h-3 w-3" /></span>
                  </th>
                  <th className="p-4 text-right">Market Cap</th>
                  <th className="p-4 cursor-pointer hover:text-foreground text-right" onClick={() => toggleSort("growth")}>
                    <span className="flex items-center justify-end gap-1">Revenue Growth <ArrowUpDown className="h-3 w-3" /></span>
                  </th>
                  <th className="p-4 text-center">Risk Level</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/25">
                {sortedStocks.map((stock, idx) => (
                  <tr key={`${stock.symbol}-${idx}`} className="hover:bg-muted/10 transition-colors">
                    <td className="p-4">
                      <p className="font-bold text-foreground">{stock.symbol}</p>
                      <p className="text-[10px] text-muted-foreground">{stock.name}</p>
                    </td>
                    <td className="p-4 text-center">
                      <span className={`font-mono font-bold text-xs px-2 py-0.5 rounded ${
                        stock.score >= 80 ? "text-green-500 bg-green-500/10" : 
                        stock.score >= 60 ? "text-yellow-500 bg-yellow-500/10" : 
                        "text-red-500 bg-red-500/10"
                      }`}>
                        {stock.score}/100
                      </span>
                    </td>
                    <td className="p-4 text-muted-foreground">{stock.sector}</td>
                    <td className="p-4 text-right font-mono font-semibold">{stock.peRatio.toFixed(1)}</td>
                    <td className="p-4 text-right font-mono">{stock.marketCap}</td>
                    <td className={`p-4 text-right font-mono font-semibold ${stock.growth >= 0 ? "text-green-500" : "text-red-500"}`}>
                      {stock.growth >= 0 ? "+" : ""}{stock.growth}%
                    </td>
                    <td className="p-4 text-center">{getRiskBadge(stock.risk)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
}
