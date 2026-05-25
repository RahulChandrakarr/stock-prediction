"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import DashboardLayout from "../../components/DashboardLayout";
import { api } from "../../lib/api";
import { 
  Briefcase, 
  TrendingUp, 
  TrendingDown, 
  History, 
  Eye, 
  Lock, 
  DollarSign, 
  ArrowUpRight,
  ArrowDownRight,
  RefreshCw,
  UserCheck
} from "lucide-react";

export default function InvestorPage() {
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [unauthorized, setUnauthorized] = useState(false);

  const fetchProfile = async () => {
    try {
      setUnauthorized(false);
      const data = await api.getInvestorProfile();
      setProfile(data);
    } catch (err: any) {
      if (err.message === "UNAUTHORIZED") {
        setUnauthorized(true);
      } else {
        console.error(err);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  if (unauthorized) {
    return (
      <DashboardLayout>
        <div className="flex flex-col items-center justify-center min-h-[60vh] max-w-md mx-auto text-center p-8 bg-zinc-900/60 border border-zinc-800 backdrop-blur-md rounded-3xl shadow-2xl">
          <div className="p-4 rounded-full bg-red-500/10 border border-red-500/20 text-red-500 mb-4 animate-bounce">
            <Lock size={32} />
          </div>
          <h2 className="text-xl font-bold text-white mb-2">Secure Portfolio Vault</h2>
          <p className="text-sm text-zinc-400 mb-6">
            Authentication token is missing or expired. Please log in to view active portfolio assets, holdings, and transaction records.
          </p>
          <Link
            href="/login"
            className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 px-4 rounded-xl transition-all shadow-md shadow-emerald-500/20"
          >
            Authenticate User Session
          </Link>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="flex flex-col gap-8 max-w-7xl mx-auto">
        
        {/* Header */}
        <section className="relative overflow-hidden p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-lg">
          <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl" />
          <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight mb-2">Investment Analytics Ledger</h1>
              <p className="text-zinc-500 dark:text-zinc-400 max-w-xl">
                Monitor live portfolio net valuations, transaction execution histories, and dynamic holding yields tracked inside local repositories.
              </p>
            </div>
            <button 
              onClick={fetchProfile}
              className="flex items-center gap-2 px-5 py-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 hover:bg-zinc-100 dark:hover:bg-zinc-900 text-sm font-semibold transition-all shadow-md shadow-black/5"
            >
              <RefreshCw size={16} />
              <span>Recalculate Ledger</span>
            </button>
          </div>
        </section>

        {loading ? (
          <div className="py-24 text-center text-zinc-400 flex flex-col items-center gap-3">
            <RefreshCw size={32} className="animate-spin text-emerald-500" />
            <span>Recalculating holdings metrics...</span>
          </div>
        ) : profile ? (
          <>
            {/* Portfolio Stats Grid */}
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { title: "Net Worth Valuation", val: `₹${profile.netWorth}`, desc: "Portfolio + Cash reserves", color: "text-white" },
                { title: "Active Portfolio Value", val: `₹${profile.portfolioValue}`, desc: "Total market value of equities", color: "text-emerald-500" },
                { title: "Total Invested Principal", val: `₹${profile.totalInvested}`, desc: "Historical purchase capital", color: "text-white" },
                { title: "Total Profit / Loss Yield", val: `${profile.totalProfitLoss >= 0 ? "+" : ""}₹${profile.totalProfitLoss}`, desc: `${profile.totalProfitLossPercent >= 0 ? "+" : ""}${profile.totalProfitLossPercent}% lifetime yield`, color: profile.totalProfitLoss >= 0 ? "text-emerald-500" : "text-red-500", icon: profile.totalProfitLoss >= 0 ? ArrowUpRight : ArrowDownRight }
              ].map((stat, idx) => {
                const Icon = stat.icon;
                return (
                  <div key={idx} className="p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 flex flex-col gap-1.5 shadow-md">
                    <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">{stat.title}</span>
                    <div className="flex items-center gap-2">
                      <span className={`text-2xl font-bold tracking-tight ${stat.color}`}>{stat.val}</span>
                      {Icon && <Icon className={`shrink-0 ${profile.totalProfitLoss >= 0 ? "text-emerald-500" : "text-red-500"}`} size={20} />}
                    </div>
                    <span className="text-[10px] text-zinc-400 dark:text-zinc-500 leading-snug">{stat.desc}</span>
                  </div>
                );
              })}
            </section>

            {/* Holdings Directory and Watchlist */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* Holdings table Columns */}
              <div className="lg:col-span-2 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-lg flex flex-col gap-6 overflow-hidden">
                <h2 className="text-lg font-bold tracking-tight flex items-center gap-2">
                  <Briefcase size={20} className="text-emerald-500" />
                  <span>Equities Portfolio Holdings</span>
                </h2>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-zinc-100 dark:border-zinc-800 text-xs font-bold text-zinc-400 uppercase tracking-wider">
                        <th className="pb-3">Asset</th>
                        <th className="pb-3">Shares</th>
                        <th className="pb-3">Avg Buy</th>
                        <th className="pb-3">Live Value</th>
                        <th className="pb-3 text-right">Profit / Loss</th>
                      </tr>
                    </thead>
                    <tbody>
                      {profile.holdings.map((h: any, idx: number) => {
                        const plUp = h.profitOrLoss >= 0;
                        return (
                          <tr key={idx} className="border-b border-zinc-100 dark:border-zinc-850 hover:bg-zinc-950/20 transition-all">
                            <td className="py-4 font-bold text-zinc-900 dark:text-white">{h.symbol}</td>
                            <td className="py-4 font-semibold">{h.shares}</td>
                            <td className="py-4 text-zinc-400">₹{h.averageBuyPrice}</td>
                            <td className="py-4 font-semibold">₹{h.marketValue}</td>
                            <td className={`py-4 text-right font-bold flex flex-col ${plUp ? "text-emerald-500" : "text-red-500"}`}>
                              <span>{plUp ? "+" : ""}₹{h.profitOrLoss}</span>
                              <span className="text-[10px]">{plUp ? "+" : ""}{h.profitOrLossPercent}%</span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Side Panels - Watchlist & Investor Bio */}
              <div className="lg:col-span-1 flex flex-col gap-8">
                
                {/* Watchlist */}
                <div className="p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-lg flex flex-col gap-4">
                  <h2 className="text-lg font-bold tracking-tight flex items-center gap-2">
                    <Eye size={20} className="text-emerald-500" />
                    <span>Watchlisted Assets</span>
                  </h2>

                  <div className="flex flex-col gap-2">
                    {profile.watchlist.map((w: string, idx: number) => (
                      <div key={idx} className="p-3.5 rounded-2xl border border-zinc-100 dark:border-zinc-800/80 bg-zinc-50/50 dark:bg-zinc-950/20 flex items-center justify-between">
                        <span className="font-bold text-sm text-zinc-900 dark:text-white">{w}</span>
                        <Link 
                          href="/predict" 
                          className="text-xs font-bold text-emerald-500 flex items-center gap-0.5 hover:underline"
                        >
                          <span>Predict Future</span>
                          <ArrowUpRight size={12} />
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Profile bio summary */}
                <div className="p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-lg flex flex-col gap-4">
                  <h2 className="text-lg font-bold tracking-tight flex items-center gap-2">
                    <UserCheck size={20} className="text-emerald-500" />
                    <span>Compliance Bio</span>
                  </h2>

                  <div className="flex flex-col gap-3 text-xs leading-relaxed text-zinc-400 dark:text-zinc-500">
                    <div className="flex flex-col">
                      <span className="font-bold text-zinc-300">Risk Profile Strategy:</span>
                      <span className="mt-0.5">{profile.riskTolerance} RISK ALLOCATION</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="font-bold text-zinc-300">Investor Profile:</span>
                      <span className="mt-0.5">{profile.bio}</span>
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* Historical transaction logs */}
            <section className="p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-lg flex flex-col gap-6 overflow-hidden">
              <h2 className="text-lg font-bold tracking-tight flex items-center gap-2">
                <History size={20} className="text-emerald-500" />
                <span>Transaction History Ledger</span>
              </h2>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-zinc-100 dark:border-zinc-800 text-xs font-bold text-zinc-400 uppercase tracking-wider">
                      <th className="pb-3">Execution Time</th>
                      <th className="pb-3">Asset</th>
                      <th className="pb-3">Action</th>
                      <th className="pb-3">Shares</th>
                      <th className="pb-3">Cost Basis</th>
                      <th className="pb-3 text-right">Execution Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {profile.transactions.map((t: any, idx: number) => {
                      const date = new Date(t.timestamp);
                      const formattedDate = date.toLocaleString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
                      const isBuy = t.transactionType === "BUY";
                      return (
                        <tr key={idx} className="border-b border-zinc-100 dark:border-zinc-850 hover:bg-zinc-950/20 transition-all">
                          <td className="py-4 text-zinc-450 text-xs">{formattedDate}</td>
                          <td className="py-4 font-bold text-zinc-900 dark:text-white">{t.symbol}</td>
                          <td className="py-4">
                            <span className={`px-2.5 py-0.5 rounded-md text-[10px] font-bold ${isBuy ? "text-emerald-500 bg-emerald-500/10" : "text-red-500 bg-red-500/10"}`}>
                              {t.transactionType}
                            </span>
                          </td>
                          <td className="py-4 font-semibold">{t.quantity}</td>
                          <td className="py-4 text-zinc-400">₹{t.price}</td>
                          <td className="py-4 text-right font-bold">₹{(t.quantity * t.price).toFixed(2)}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>
          </>
        ) : (
          <div className="py-24 text-center text-zinc-400">
            Failed to build profile analytics.
          </div>
        )}

      </div>
    </DashboardLayout>
  );
}
