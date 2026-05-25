"use client";

import React, { useState, useEffect } from "react";
import DashboardLayout from "../../components/DashboardLayout";
import { api } from "../../lib/api";
import { 
  TrendingUp, 
  TrendingDown, 
  Search, 
  Globe, 
  BookOpen, 
  Activity, 
  DollarSign, 
  ChevronRight,
  RefreshCw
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

export default function DashboardPage() {
  const [stocks, setStocks] = useState<any[]>([]);
  const [filteredStocks, setFilteredStocks] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [selectedStock, setSelectedStock] = useState<any>(null);
  const [historyData, setHistoryData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [chartLoading, setChartLoading] = useState(false);

  const fetchStocks = async () => {
    try {
      const data = await api.getStocks();
      setStocks(data);
      setFilteredStocks(data);
      if (data.length > 0 && !selectedStock) {
        setSelectedStock(data[0]);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStocks();
    const interval = setInterval(fetchStocks, 10000); // Polling every 10s for live feel
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (selectedStock) {
      const fetchHistory = async () => {
        setChartLoading(true);
        try {
          const hist = await api.getHistory(selectedStock.symbol, 30);
          setHistoryData(hist);
        } catch (err) {
          console.error(err);
        } finally {
          setChartLoading(false);
        }
      };
      fetchHistory();
    }
  }, [selectedStock]);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setSearch(val);
    if (val.trim() === "") {
      setFilteredStocks(stocks);
    } else {
      const term = val.toUpperCase();
      setFilteredStocks(
        stocks.filter(
          (s) => s.symbol.includes(term) || s.name.toUpperCase().includes(term)
        )
      );
    }
  };

  const chartData = {
    labels: historyData.map((d) => {
      const date = new Date(d.date);
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }),
    datasets: [
      {
        fill: true,
        label: `${selectedStock?.symbol || ""} Closing Price`,
        data: historyData.map((d) => d.close),
        borderColor: '#10b981',
        backgroundColor: 'rgba(16, 185, 129, 0.05)',
        tension: 0.2,
        pointRadius: 1,
        borderWidth: 2,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        mode: 'index' as const,
        intersect: false,
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: '#888' },
      },
      y: {
        grid: { color: 'rgba(128,128,128,0.1)' },
        ticks: { color: '#888' },
      },
    },
  };

  const newsItems = [
    {
      title: "Federal Reserve hints at interest rate cuts as inflation softens",
      source: "Financial Times",
      time: "2 hours ago",
      sentiment: "positive",
    },
    {
      title: "Tech giants invest record $40B in custom AI microprocessor foundries",
      source: "TechCrunch",
      time: "5 hours ago",
      sentiment: "positive",
    },
    {
      title: "Automotive chip shortage triggers volatility in electric vehicle listings",
      source: "Reuters",
      time: "1 day ago",
      sentiment: "negative",
    },
  ];

  return (
    <DashboardLayout>
      <div className="flex flex-col gap-8 max-w-7xl mx-auto">
        
        {/* Welcome Section */}
        <section className="relative overflow-hidden p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-lg">
          <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl" />
          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight mb-2">Market Intelligence Center</h1>
              <p className="text-zinc-500 dark:text-zinc-400 max-w-xl">
                Track live market valuations, analyze historical trends, and consult LSTM neural forecasting systems to refine your allocation decisions.
              </p>
            </div>
            <button 
              onClick={fetchStocks}
              className="flex items-center gap-2 px-5 py-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 hover:bg-zinc-100 dark:hover:bg-zinc-900 text-sm font-semibold transition-all shadow-md shadow-black/5"
            >
              <RefreshCw size={16} />
              <span>Refresh Market</span>
            </button>
          </div>
        </section>

        {/* Global Markets Index Cards */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { name: "S&P 500 Index", val: "5,308.12", change: "+0.85%", up: true },
            { name: "NASDAQ Composite", val: "16,685.97", change: "+1.24%", up: true },
            { name: "Dow Jones Industrial", val: "39,807.35", change: "-0.12%", up: false }
          ].map((index, idx) => (
            <div key={idx} className="p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 flex items-center justify-between shadow-md">
              <div className="flex flex-col gap-1">
                <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">{index.name}</span>
                <span className="text-2xl font-bold tracking-tight">{index.val}</span>
              </div>
              <span className={`flex items-center gap-1 text-sm font-bold px-3 py-1.5 rounded-full ${index.up ? "text-emerald-500 bg-emerald-500/10" : "text-red-500 bg-red-500/10"}`}>
                {index.up ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                <span>{index.change}</span>
              </span>
            </div>
          ))}
        </section>

        {/* Interactive Stock Grid & Detailed Historical Analytics */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Stock Directory / search Column */}
          <div className="lg:col-span-1 flex flex-col gap-6">
            <div className="p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-lg flex flex-col gap-4">
              <h2 className="text-lg font-bold tracking-tight">Active Stocks</h2>
              
              {/* Search Bar */}
              <div className="relative">
                <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" />
                <input
                  type="text"
                  placeholder="Search symbol or name..."
                  value={search}
                  onChange={handleSearch}
                  className="w-full pl-12 pr-4 py-3 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl text-sm focus:outline-none focus:border-emerald-500 transition-all text-zinc-900 dark:text-white"
                />
              </div>

              {/* Stock Card List */}
              <div className="flex flex-col gap-2 max-h-[360px] overflow-y-auto pr-1">
                {loading ? (
                  <div className="py-12 text-center text-zinc-400 flex flex-col items-center gap-3">
                    <RefreshCw size={24} className="animate-spin text-emerald-500" />
                    <span>Loading active directory...</span>
                  </div>
                ) : filteredStocks.length === 0 ? (
                  <div className="py-12 text-center text-zinc-400">No stocks found matching search.</div>
                ) : (
                  filteredStocks.map((stock) => {
                    const isSelected = selectedStock?.symbol === stock.symbol;
                    const changeUp = stock.changePercent >= 0;
                    return (
                      <button
                        key={stock.symbol}
                        onClick={() => setSelectedStock(stock)}
                        className={`w-full p-4 rounded-2xl border text-left flex items-center justify-between transition-all ${
                          isSelected 
                            ? "border-emerald-500/30 bg-emerald-500/5 shadow-md shadow-emerald-500/5" 
                            : "border-zinc-100 dark:border-zinc-800/80 bg-zinc-50/50 dark:bg-zinc-950/40 hover:bg-zinc-100 dark:hover:bg-zinc-900/40"
                        }`}
                      >
                        <div className="flex flex-col">
                          <span className="font-bold text-sm text-zinc-900 dark:text-white">{stock.symbol}</span>
                          <span className="text-xs text-zinc-400 dark:text-zinc-500 truncate max-w-[120px]">{stock.name}</span>
                        </div>
                        <div className="flex flex-col items-end">
                          <span className="font-semibold text-sm">₹{stock.price}</span>
                          <span className={`text-xs font-bold flex items-center gap-0.5 ${changeUp ? "text-emerald-500" : "text-red-500"}`}>
                            {changeUp ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
                            <span>{changeUp ? "+" : ""}{stock.changePercent}%</span>
                          </span>
                        </div>
                      </button>
                    );
                  })
                )}
              </div>
            </div>
          </div>

          {/* Historical Charting Panel Column */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <div className="p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-lg flex flex-col gap-6">
              {selectedStock ? (
                <>
                  {/* Detailed Stock Snapshot */}
                  <div className="flex items-center justify-between">
                    <div className="flex flex-col">
                      <div className="flex items-center gap-2.5">
                        <span className="text-2xl font-bold tracking-tight">{selectedStock.symbol}</span>
                        <span className="text-sm px-2.5 py-0.5 rounded-md bg-zinc-100 dark:bg-zinc-800 font-medium text-zinc-400">{selectedStock.name}</span>
                      </div>
                      <span className="text-xs text-zinc-400 dark:text-zinc-500 mt-1">Live data feed • Updated just now</span>
                    </div>

                    <div className="flex flex-col items-end">
                      <span className="text-2xl font-bold">₹{selectedStock.price}</span>
                      <span className={`text-sm font-bold flex items-center gap-0.5 ${selectedStock.changePercent >= 0 ? "text-emerald-500" : "text-red-500"}`}>
                        {selectedStock.changePercent >= 0 ? "+" : ""}{selectedStock.changePercent}%
                      </span>
                    </div>
                  </div>

                  {/* Chart Container */}
                  <div className="h-[280px] w-full relative">
                    {chartLoading ? (
                      <div className="absolute inset-0 flex items-center justify-center bg-zinc-950/20 backdrop-blur-xs">
                        <RefreshCw size={28} className="animate-spin text-emerald-500" />
                      </div>
                    ) : (
                      <Line data={chartData} options={chartOptions} />
                    )}
                  </div>

                  {/* High/Low/Volume Metrics */}
                  <div className="grid grid-cols-3 gap-4 border-t border-zinc-100 dark:border-zinc-800 pt-4">
                    <div className="flex flex-col">
                      <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-1">High Price</span>
                      <span className="text-sm font-bold">₹{selectedStock.high}</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-1">Low Price</span>
                      <span className="text-sm font-bold">₹{selectedStock.low}</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-1">Trade Volume</span>
                      <span className="text-sm font-bold">{(selectedStock.volume / 1000000).toFixed(1)}M</span>
                    </div>
                  </div>
                </>
              ) : (
                <div className="h-[380px] flex items-center justify-center text-zinc-400">
                  Select a stock from the directory to view analytics.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Dynamic Financial News & Regulatory Feed */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Curated Feed Column */}
          <div className="p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-lg flex flex-col gap-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold tracking-tight flex items-center gap-2">
                <BookOpen size={20} className="text-emerald-500" />
                <span>Market Pulse News</span>
              </h2>
              <span className="text-xs font-semibold text-zinc-400 flex items-center gap-1 cursor-pointer hover:text-emerald-500">
                <span>View all</span>
                <ChevronRight size={14} />
              </span>
            </div>

            <div className="flex flex-col gap-4">
              {newsItems.map((item, idx) => (
                <div key={idx} className="p-4 rounded-2xl border border-zinc-100 dark:border-zinc-800/80 bg-zinc-50/50 dark:bg-zinc-950/20 flex flex-col gap-2 hover:border-zinc-300 dark:hover:border-zinc-700 transition-all">
                  <h3 className="text-sm font-bold text-zinc-900 dark:text-white leading-relaxed">{item.title}</h3>
                  <div className="flex items-center justify-between text-xs text-zinc-400 dark:text-zinc-500">
                    <span>{item.source} • {item.time}</span>
                    <span className={`font-semibold capitalize px-2 py-0.5 rounded-full ${item.sentiment === "positive" ? "text-emerald-500 bg-emerald-500/10" : "text-red-500 bg-red-500/10"}`}>
                      {item.sentiment}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick System Stats Column */}
          <div className="p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-lg flex flex-col gap-6">
            <h2 className="text-lg font-bold tracking-tight flex items-center gap-2">
              <Activity size={20} className="text-emerald-500" />
              <span>Neural Predictor Metrics</span>
            </h2>

            <div className="grid grid-cols-2 gap-4">
              {[
                { title: "Avg AI Accuracy", val: "91.8%", desc: "LSTM predictions vs actuals" },
                { title: "Calculations / Sec", val: "4.8K", desc: "Real-time regression matrices" },
                { title: "Protected Data Blocks", val: "128K", desc: "Stateless security packets" },
                { title: "API Server Uptime", val: "99.98%", desc: "Spring Boot core status" }
              ].map((stat, idx) => (
                <div key={idx} className="p-4 rounded-2xl border border-zinc-100 dark:border-zinc-800/80 bg-zinc-50/50 dark:bg-zinc-950/20 flex flex-col gap-1">
                  <span className="text-xs font-semibold text-zinc-400">{stat.title}</span>
                  <span className="text-xl font-bold tracking-tight text-emerald-500">{stat.val}</span>
                  <span className="text-[10px] text-zinc-400 dark:text-zinc-500 leading-snug">{stat.desc}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

      </div>
    </DashboardLayout>
  );
}
