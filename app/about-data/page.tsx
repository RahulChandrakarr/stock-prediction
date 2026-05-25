"use client";

import React from "react";
import DashboardLayout from "../../components/DashboardLayout";
import { 
  Database, 
  Cpu, 
  Layers, 
  GitBranch, 
  Network, 
  ShieldCheck, 
  Award,
  Users
} from "lucide-react";

export default function AboutDataPage() {
  return (
    <DashboardLayout>
      <div className="flex flex-col gap-8 max-w-5xl mx-auto">
        
        {/* Header */}
        <section className="relative overflow-hidden p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-lg">
          <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl" />
          <div className="relative z-10">
            <h1 className="text-3xl font-extrabold tracking-tight mb-2">Model Specifications & Data Flow</h1>
            <p className="text-zinc-500 dark:text-zinc-400 max-w-xl">
              Understand the mathematical formulas, network layout parameters, and API integration vectors governing the SmartStock pipeline.
            </p>
          </div>
        </section>

        {/* LSTM Architecture Card */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          <div className="p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-lg flex flex-col gap-5">
            <h2 className="text-lg font-bold tracking-tight flex items-center gap-2">
              <Cpu size={20} className="text-emerald-500" />
              <span>LSTM Neural Core Specs</span>
            </h2>
            
            <p className="text-xs text-zinc-400 leading-relaxed">
              The forecasting model utilizes a Recurrent Neural Network (RNN) structure equipped with Long Short-Term Memory (LSTM) blocks. These blocks prevent vanishing gradient issues over long backpropagation cycles, allowing historical price trends (past 90 days) to accurately influence future price trajectories.
            </p>

            <div className="flex flex-col gap-3">
              {[
                { title: "Input Node Sequence", val: "90 timesteps (Daily Closing Prices)" },
                { title: "LSTM Hidden Layers", val: "2 Layers x 128 Neurons each" },
                { title: "Dropout Regularization", val: "0.2 (20% random node exclusion)" },
                { title: "Dense Output layer", val: "1 node (Forecast Close Price)" },
                { title: "Activation & Optimizer", val: "Linear Activation / Adam Optimizer" }
              ].map((spec, idx) => (
                <div key={idx} className="flex justify-between items-center text-xs py-2 border-b border-zinc-150 dark:border-zinc-850">
                  <span className="text-zinc-400">{spec.title}</span>
                  <span className="font-semibold text-zinc-200">{spec.val}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-lg flex flex-col gap-5">
            <h2 className="text-lg font-bold tracking-tight flex items-center gap-2">
              <Database size={20} className="text-emerald-500" />
              <span>Market Feed Connectors</span>
            </h2>

            <p className="text-xs text-zinc-400 leading-relaxed">
              Historical pricing indexes and active market valuations are synced from public institutional APIs.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
              <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800/80 flex flex-col gap-2">
                <span className="text-sm font-bold flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  <span>Alpha Vantage</span>
                </span>
                <p className="text-[10px] text-zinc-400 dark:text-zinc-500 leading-relaxed">
                  Utilized for real-time intra-day stock status and volume updates. Syncs active stock tickers dynamically.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800/80 flex flex-col gap-2">
                <span className="text-sm font-bold flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                  <span>Yahoo Finance</span>
                </span>
                <p className="text-[10px] text-zinc-400 dark:text-zinc-500 leading-relaxed">
                  Fetches comprehensive historical OHLC charts over the last 90 business days to supply LSTM training databases.
                </p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800/80 flex items-center gap-3 mt-auto">
              <Award size={24} className="text-emerald-500 shrink-0" />
              <div className="flex flex-col text-[10px] text-zinc-400 dark:text-zinc-500 leading-relaxed">
                <span className="font-semibold text-zinc-300">Continuous Calibration</span>
                <span>Optimized using Mean Squared Error (MSE) loss metrics, updating dynamic weights once every 24 hours.</span>
              </div>
            </div>
          </div>

        </section>

        {/* REST Architecture Flow Chart */}
        <section className="p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-lg flex flex-col gap-6">
          <h2 className="text-lg font-bold tracking-tight flex items-center gap-2">
            <Network size={20} className="text-emerald-500" />
            <span>Full-Stack Architecture & Data Pipelines</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
            
            {[
              { step: "1. Next.js Frontend", title: "Client Layer", desc: "App Router interface rendering visual charts, dashboard matrices, forms, and storing JWT authentication states locally.", icon: Layers },
              { step: "2. Spring Boot REST API", title: "Business Logic", desc: "Exposes secure endpoints on port 8081. Orchestrates JWT token verification, ROI projections, and seeds random walk curves.", icon: GitBranch },
              { step: "3. MySQL Stock Database", title: "Persistent Storage", desc: "Houses core entity tables like User profiles, Transaction histories, and Candidate details using JPA Hibernate.", icon: Database }
            ].map((node, idx) => {
              const Icon = node.icon;
              return (
                <div key={idx} className="p-5 rounded-2xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800/80 flex flex-col gap-3 relative">
                  <div className="h-10 w-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 flex items-center justify-center font-bold">
                    <Icon size={20} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-emerald-500">{node.step}</span>
                    <span className="text-sm font-bold mt-0.5">{node.title}</span>
                  </div>
                  <p className="text-xs text-zinc-400 dark:text-zinc-500 leading-relaxed">
                    {node.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Developer bio info */}
        <section className="p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-lg flex flex-col gap-6">
          <h2 className="text-lg font-bold tracking-tight flex items-center gap-2">
            <Users size={20} className="text-emerald-500" />
            <span>Developer Profile</span>
          </h2>
          
          <div className="flex items-start gap-4">
            <div className="h-12 w-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 flex items-center justify-center font-extrabold text-lg">
              CG
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-base font-bold">Chaitanya Garg</span>
              <p className="text-xs text-zinc-400 dark:text-zinc-500 leading-relaxed max-w-2xl">
                Full-Stack Systems Engineer specialized in secure Spring Boot JVM architectures, Next.js client-side visual analytics, and LSTM deep learning integrations. Dedicated to constructing bulletproof fintech products with pristine aesthetics and sub-millisecond response rates.
              </p>
            </div>
          </div>
        </section>

      </div>
    </DashboardLayout>
  );
}
