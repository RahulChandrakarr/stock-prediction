"use client";

import React, { useState, useEffect } from "react";
import DashboardLayout from "../../components/DashboardLayout";
import { api } from "../../lib/api";
import { 
  Calculator, 
  TrendingUp, 
  AlertTriangle, 
  ShieldAlert, 
  ShieldCheck, 
  PieChart, 
  ArrowUpRight,
  Loader2,
  Info
} from "lucide-react";

export default function InvestmentPage() {
  const [stocks, setStocks] = useState<any[]>([]);
  const [symbol, setSymbol] = useState("AAPL");
  const [amount, setAmount] = useState("10000");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStocksList = async () => {
      try {
        const data = await api.getStocks();
        setStocks(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchStocksList();
  }, []);

  const handleCalculate = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsedAmount = parseFloat(amount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      setError("Please enter a valid investment amount greater than 0.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const data = await api.calculateInvestment(symbol, parsedAmount);
      setResult(data);
    } catch (err: any) {
      setError(err.message || "Failed to calculate ROI. Make sure you are logged in.");
    } finally {
      setLoading(false);
    }
  };

  const getRiskBadge = (level: string) => {
    switch (level) {
      case "HIGH":
        return (
          <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-red-500/10 border border-red-500/30 text-red-400">
            <ShieldAlert size={14} />
            <span>HIGH RISK</span>
          </span>
        );
      case "LOW":
        return (
          <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
            <ShieldCheck size={14} />
            <span>LOW RISK</span>
          </span>
        );
      default:
        return (
          <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-amber-500/10 border border-amber-500/30 text-amber-400">
            <AlertTriangle size={14} />
            <span>MEDIUM RISK</span>
          </span>
        );
    }
  };

  return (
    <DashboardLayout>
      <div className="flex flex-col gap-8 max-w-7xl mx-auto">
        
        {/* Header */}
        <section className="relative overflow-hidden p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-lg">
          <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl" />
          <div className="relative z-10">
            <h1 className="text-3xl font-extrabold tracking-tight mb-2">Portfolio ROI Calculator</h1>
            <p className="text-zinc-500 dark:text-zinc-400 max-w-2xl">
              Model potential asset yields, compound growth rates, and discover intelligent diversification profiles customized to your capital limits.
            </p>
          </div>
        </section>

        {/* Inputs */}
        <section className="p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-lg">
          <form onSubmit={handleCalculate} className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
            
            {/* Amount */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Capital Principal (₹)</label>
              <input
                type="number"
                required
                min="1"
                placeholder="e.g. 10000"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl text-sm focus:outline-none focus:border-emerald-500 text-zinc-900 dark:text-white transition-all"
              />
            </div>

            {/* Select Stock */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Target Equity</label>
              <select
                value={symbol}
                onChange={(e) => setSymbol(e.target.value)}
                className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl text-sm focus:outline-none focus:border-emerald-500 text-zinc-900 dark:text-white transition-all"
              >
                {stocks.map((s) => (
                  <option key={s.symbol} value={s.symbol}>
                    {s.symbol} - {s.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-emerald-500 hover:bg-emerald-600 disabled:bg-emerald-800 disabled:cursor-not-allowed text-white font-bold py-3.5 px-4 rounded-2xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20"
            >
              {loading ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  <span>Calculating ROI...</span>
                </>
              ) : (
                <>
                  <Calculator size={18} />
                  <span>Compute Allocation</span>
                </>
              )}
            </button>
          </form>

          {error && (
            <div className="mt-6 p-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm flex items-center gap-3">
              <Info size={18} />
              <span>{error}</span>
            </div>
          )}
        </section>

        {/* Results Panel */}
        {result && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* ROI Snapshot Column */}
            <div className="lg:col-span-1 flex flex-col gap-6">
              <div className="p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-lg flex flex-col gap-6">
                <h2 className="text-lg font-bold tracking-tight">Investment Summary</h2>
                
                {/* Total Value Ring/Block */}
                <div className="p-5 rounded-2xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800/80 flex flex-col gap-1">
                  <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Projected Portfolio Value</span>
                  <span className="text-3xl font-extrabold text-white tracking-tight">₹{result.estimatedReturn}</span>
                  <span className="text-xs font-semibold text-emerald-500 flex items-center gap-0.5 mt-2">
                    <ArrowUpRight size={14} />
                    <span>Expected ROI: {result.roi}%</span>
                  </span>
                </div>

                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-zinc-400">Target Share Count:</span>
                    <span className="font-bold">{result.sharesCount} shares</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-zinc-400">Principal Amount:</span>
                    <span className="font-semibold">₹{result.investmentAmount}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-zinc-400">Expected Profit Yield:</span>
                    <span className="font-semibold text-emerald-500">+₹{result.netProfit}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-zinc-400">Risk Profile:</span>
                    {getRiskBadge(result.riskLevel)}
                  </div>
                </div>

                <div className="border-t border-zinc-100 dark:border-zinc-800 pt-4 flex flex-col gap-2">
                  <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Suggested Strategy</span>
                  <p className="text-xs text-zinc-400 dark:text-zinc-500 leading-relaxed">
                    {result.strategy}
                  </p>
                </div>
              </div>
            </div>

            {/* Asset Allocation & Projections Columns */}
            <div className="lg:col-span-2 flex flex-col gap-8">
              
              {/* Asset Allocation progress bars */}
              <div className="p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-lg flex flex-col gap-6">
                <h2 className="text-lg font-bold tracking-tight flex items-center gap-2">
                  <PieChart size={20} className="text-emerald-500" />
                  <span>Recommended Diversification Matrix</span>
                </h2>

                <div className="flex flex-col gap-4">
                  {result.allocation.map((alloc: any, idx: number) => {
                    const colors = ["bg-emerald-500", "bg-blue-500", "bg-purple-500", "bg-zinc-500"];
                    const color = colors[idx % colors.length];
                    return (
                      <div key={idx} className="flex flex-col gap-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="font-semibold">{alloc.asset}</span>
                          <span className="font-bold text-zinc-400">{alloc.percentage}%</span>
                        </div>
                        <div className="w-full h-2.5 rounded-full bg-zinc-100 dark:bg-zinc-950 overflow-hidden">
                          <div className={`h-full rounded-full ${color}`} style={{ width: `${alloc.percentage}%` }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Multi Year Compounding Growth */}
              <div className="p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-lg flex flex-col gap-6">
                <h2 className="text-lg font-bold tracking-tight flex items-center gap-2">
                  <TrendingUp size={20} className="text-emerald-500" />
                  <span>5-Year Compounding Projections</span>
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-5 gap-4">
                  {result.projections.map((proj: any, idx: number) => (
                    <div key={idx} className="p-4 rounded-2xl border border-zinc-100 dark:border-zinc-800/80 bg-zinc-50/50 dark:bg-zinc-950/20 flex flex-col gap-1 text-center">
                      <span className="text-xs font-bold text-zinc-400">{proj.year}</span>
                      <span className="text-sm font-bold mt-1">₹{proj.value}</span>
                      <span className="text-[10px] text-emerald-500 font-semibold">Profit: +₹{proj.profit}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>
        )}

      </div>
    </DashboardLayout>
  );
}
