import React from "react";
import Link from "next/link";
import { 
  TrendingUp, 
  LineChart, 
  PieChart, 
  Briefcase, 
  UserCheck, 
  ArrowRight,
  ShieldCheck,
  Server
} from "lucide-react";

export default async function Home() {
  let backendMessage = "Connecting to JVM API...";
  let isConnected = false;
  
  const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8081";
  try {
    const res = await fetch(`${apiBaseUrl}/api/status`, { cache: 'no-store' });
    if (res.ok) {
      const data = await res.json();
      backendMessage = data.message;
      isConnected = true;
    } else {
      backendMessage = "Failed to secure connection response.";
    }
  } catch (error) {
    backendMessage = "Backend JVM API is currently offline.";
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col font-sans relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-0 left-1/4 -translate-x-1/2 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 right-1/4 translate-x-1/2 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[120px]" />

      {/* Navigation Header */}
      <header className="w-full max-w-7xl mx-auto px-6 py-6 flex items-center justify-between z-10">
        <div className="flex items-center gap-2 font-bold text-xl tracking-tight text-emerald-500">
          <TrendingUp />
          <span>SmartStock <span className="font-light text-zinc-400 text-base">AI</span></span>
        </div>
        <div className="flex items-center gap-4">
          <Link 
            href="/login" 
            className="text-sm font-semibold text-zinc-400 hover:text-zinc-100 transition-all"
          >
            Sign In
          </Link>
          <Link 
            href="/dashboard" 
            className="flex items-center gap-1.5 px-4.5 py-2 text-sm font-bold rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white transition-all shadow-md shadow-emerald-500/20"
          >
            <span>Console</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-6 py-16 md:py-24 z-10 flex flex-col gap-16">
        
        <section className="text-center flex flex-col items-center gap-6 max-w-4xl mx-auto">
          <span className="px-4 py-1.5 rounded-full text-xs font-bold bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 tracking-wide uppercase">
            LSTM Price Forecasting Engine
          </span>
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-tight sm:leading-none text-white">
            Predict Ticker Valuations With <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-500">Neural Intelligence</span>
          </h1>
          <p className="text-base sm:text-lg text-zinc-400 max-w-2xl leading-relaxed">
            Harness deep learning algorithms, mathematical random walk simulations, and compliance ledgers to formulate high-fidelity investment strategies.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4 mt-4 w-full justify-center">
            <Link 
              href="/dashboard"
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold transition-all shadow-xl shadow-emerald-500/20 flex items-center justify-center gap-2"
            >
              <span>Explore Active Tickers</span>
              <ArrowRight size={18} />
            </Link>
            <Link 
              href="/about-data"
              className="w-full sm:w-auto px-8 py-4 rounded-2xl border border-zinc-800 bg-zinc-900/60 hover:bg-zinc-900 text-zinc-200 font-bold transition-all flex items-center justify-center gap-2"
            >
              <span>View LSTM Architecture</span>
            </Link>
          </div>
        </section>

        {/* Feature Grid */}
        <section className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { title: "AI Price Forecaster", desc: "Formulate 7, 15, or 30-day price trajectories utilizing LSTM deep learning nodes.", icon: LineChart, href: "/predict" },
            { title: "ROI Optimizer", desc: "Input capital parameters to generate compound multi-year yields and allocations.", icon: PieChart, href: "/investment" },
            { title: "Portfolio Ledger", desc: "Log virtual equity buy/sell transactions and compute live Profit & Loss metrics.", icon: Briefcase, href: "/investor" },
            { title: "KYC Verification", desc: "Submit secure candidate identification detail profiles to clear compliance filters.", icon: UserCheck, href: "/candidate-details" }
          ].map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <Link 
                key={idx} 
                href={feat.href}
                className="p-6 rounded-3xl border border-zinc-900 bg-zinc-900/40 hover:bg-zinc-900/60 hover:border-zinc-850 transition-all flex flex-col gap-4 shadow-xl"
              >
                <div className="h-10 w-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 flex items-center justify-center font-bold">
                  <Icon size={20} />
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="font-bold text-base text-white">{feat.title}</h3>
                  <p className="text-xs text-zinc-400 leading-relaxed mt-1">{feat.desc}</p>
                </div>
              </Link>
            );
          })}
        </section>

        {/* Dynamic Integration Status Monitor */}
        <section className="max-w-2xl mx-auto w-full">
          <div className="p-6 rounded-3xl border border-zinc-900 bg-zinc-900/30 backdrop-blur-xs flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
            <div className="flex items-center gap-3">
              <div className={`p-3 rounded-2xl ${isConnected ? "bg-emerald-500/10 border border-emerald-500/20 text-emerald-500" : "bg-red-500/10 border border-red-500/20 text-red-500"}`}>
                <Server size={22} className={isConnected ? "animate-pulse" : ""} />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">JVM API Diagnostic</span>
                <span className="text-sm font-bold text-white mt-0.5">Connection Status</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className={`w-2.5 h-2.5 rounded-full ${isConnected ? "bg-emerald-500" : "bg-red-500"}`} />
              <span className={`text-xs font-mono font-bold uppercase tracking-wider ${isConnected ? "text-emerald-400" : "text-red-400"}`}>
                {backendMessage}
              </span>
            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="w-full max-w-7xl mx-auto px-6 py-8 border-t border-zinc-900/80 z-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
        <span>© 2026 SmartStock AI. Simulated sandbox environments.</span>
        <div className="flex gap-4">
          <Link href="/policy" className="hover:underline">Terms & Disclaimer</Link>
          <Link href="/about-data" className="hover:underline">System Specs</Link>
        </div>
      </footer>
    </div>
  );
}
