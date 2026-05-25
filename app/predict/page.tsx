"use client";

import React, { useState, useEffect } from "react";
import DashboardLayout from "../../components/DashboardLayout";
import { api } from "../../lib/api";
import { 
  LineChart, 
  ChevronRight, 
  HelpCircle, 
  Zap, 
  TrendingUp, 
  TrendingDown, 
  Loader2, 
  Info,
  ShieldCheck
} from "lucide-react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export default function PredictPage() {
  const [stocks, setStocks] = useState<any[]>([]);
  const [symbol, setSymbol] = useState("TSLA");
  const [duration, setDuration] = useState(15);
  const [loading, setLoading] = useState(false);
  const [predictionData, setPredictionData] = useState<any>(null);
  const [historicalData, setHistoricalData] = useState<any[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDropdownStocks = async () => {
      try {
        const data = await api.getStocks();
        setStocks(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchDropdownStocks();
  }, []);

  const handlePredict = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!symbol) return;

    setLoading(true);
    setError("");
    setPredictionData(null);

    try {
      // 1. Fetch historical
      const history = await api.getHistory(symbol, 30);
      setHistoricalData(history);

      // 2. Fetch predictions
      const predictions = await api.predictStock(symbol, duration);
      setPredictionData(predictions);
    } catch (err: any) {
      setError(err.message || "Failed to calculate predictions. Make sure the symbol is valid.");
    } finally {
      setLoading(false);
    }
  };

  // Stitched Historical + Predicted Chart data
  const getChartData = () => {
    if (!predictionData || historicalData.length === 0) return { labels: [], datasets: [] };

    const labels: string[] = [];
    const histClose: (number | null)[] = [];
    const predClose: (number | null)[] = [];

    // Append historical points
    historicalData.forEach((h) => {
      const date = new Date(h.date);
      labels.push(date.toLocaleDateString("en-US", { month: "short", day: "numeric" }));
      histClose.push(h.close);
      predClose.push(null); // empty placeholder for predictions
    });

    // Add visual bridge point (last historical point links to first prediction point)
    const lastHist = historicalData[historicalData.length - 1];
    
    // Append prediction points
    predictionData.predictions.forEach((p: any, idx: number) => {
      const date = new Date(p.date);
      labels.push(date.toLocaleDateString("en-US", { month: "short", day: "numeric" }));
      histClose.push(null);
      
      // Connect bridge
      if (idx === 0) {
        predClose[predClose.length - 1] = lastHist.close;
      }
      predClose.push(p.predictedClose);
    });

    return {
      labels,
      datasets: [
        {
          label: "Historical Close",
          data: histClose,
          borderColor: "#71717a",
          borderWidth: 2,
          pointRadius: 0,
          fill: false,
        },
        {
          label: "LSTM Forecasted Close",
          data: predClose,
          borderColor: "#10b981",
          borderWidth: 2,
          borderDash: [5, 5],
          pointRadius: 2,
          fill: false,
        },
      ],
    };
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: "top" as const,
        labels: { color: "#888" },
      },
      tooltip: {
        mode: "index" as const,
        intersect: false,
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: "#888" },
      },
      y: {
        grid: { color: "rgba(128, 128, 128, 0.1)" },
        ticks: { color: "#888" },
      },
    },
  };

  const getRecommendationBadge = (rec: string) => {
    switch (rec) {
      case "BUY":
        return (
          <span className="px-5 py-2.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-extrabold text-lg tracking-wider animate-pulse flex items-center gap-2 shadow-lg shadow-emerald-500/10">
            <TrendingUp size={20} />
            <span>AI TRIGGER: BUY</span>
          </span>
        );
      case "SELL":
        return (
          <span className="px-5 py-2.5 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-400 font-extrabold text-lg tracking-wider animate-pulse flex items-center gap-2 shadow-lg shadow-red-500/10">
            <TrendingDown size={20} />
            <span>AI TRIGGER: SELL</span>
          </span>
        );
      default:
        return (
          <span className="px-5 py-2.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400 font-extrabold text-lg tracking-wider flex items-center gap-2">
            <HelpCircle size={20} />
            <span>AI TRIGGER: HOLD</span>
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
            <h1 className="text-3xl font-extrabold tracking-tight mb-2">LSTM Neural Price Forecaster</h1>
            <p className="text-zinc-500 dark:text-zinc-400 max-w-2xl">
              Leverage Recurrent Neural Networks (RNN) and LSTM nodes to compute expected pricing intervals over 7, 15, or 30 trading days.
            </p>
          </div>
        </section>

        {/* Input Parameters Box */}
        <section className="p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-lg">
          <form onSubmit={handlePredict} className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
            
            {/* Symbol Dropdown & Text Field */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Select Stock Asset</label>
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

            {/* Duration select */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Forecast Horizon</label>
              <select
                value={duration}
                onChange={(e) => setDuration(Number(e.target.value))}
                className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl text-sm focus:outline-none focus:border-emerald-500 text-zinc-900 dark:text-white transition-all"
              >
                <option value={7}>Short Term (7 Days)</option>
                <option value={15}>Medium Term (15 Days)</option>
                <option value={30}>Long Term (30 Days)</option>
              </select>
            </div>

            {/* Submit button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-emerald-500 hover:bg-emerald-600 disabled:bg-emerald-800 disabled:cursor-not-allowed text-white font-bold py-3.5 px-4 rounded-2xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20"
            >
              {loading ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  <span>Computing Matrices...</span>
                </>
              ) : (
                <>
                  <Zap size={18} />
                  <span>Run Prediction Model</span>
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

        {/* Prediction Results Panel */}
        {predictionData && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Visual Chart Panel */}
            <div className="lg:col-span-2 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-lg flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold tracking-tight">Price Forecasting Chart</h2>
                <span className="text-xs text-zinc-400 dark:text-zinc-500">Historical stitched with LSTM Forecast</span>
              </div>
              <div className="h-[300px] w-full">
                <Line data={getChartData()} options={chartOptions} />
              </div>
            </div>

            {/* Neural Metrics Panel */}
            <div className="lg:col-span-1 flex flex-col gap-6">
              <div className="p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-lg flex flex-col gap-6">
                <h2 className="text-lg font-bold tracking-tight">LSTM Diagnostics</h2>
                
                <div className="flex flex-col items-center py-4 border-b border-zinc-100 dark:border-zinc-800">
                  <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">Model Decision</span>
                  {getRecommendationBadge(predictionData.recommendation)}
                </div>

                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-zinc-400">Forecasting Accuracy:</span>
                    <span className="font-bold text-emerald-500">{predictionData.accuracy}%</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-zinc-400">Net Price Shift:</span>
                    <span className={`font-bold flex items-center gap-0.5 ${predictionData.netChangePercent >= 0 ? "text-emerald-500" : "text-red-500"}`}>
                      {predictionData.netChangePercent >= 0 ? "+" : ""}{predictionData.netChangePercent}%
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-zinc-400">Neural Network Model:</span>
                    <span className="font-semibold">{predictionData.modelType}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-zinc-400">Mean Squared Error:</span>
                    <span className="font-mono text-zinc-300">{predictionData.trainingLoss}</span>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800/80 flex gap-3 text-xs text-zinc-400 dark:text-zinc-500 leading-relaxed">
                  <ShieldCheck size={28} className="text-emerald-500 shrink-0 mt-0.5" />
                  <span>
                    Model predictions are generated based on mathematical probability algorithms and optimized weights. Standard risk models apply.
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </DashboardLayout>
  );
}
