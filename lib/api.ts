const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8081";

// Helper to get auth headers
const getHeaders = (isMultipart = false) => {
  const token = typeof window !== 'undefined' ? localStorage.getItem("token") : null;
  const headers: Record<string, string> = {};
  
  if (!isMultipart) {
    headers["Content-Type"] = "application/json";
  }
  
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }
  
  return headers;
};

export const api = {
  // Authentication
  async login(payload: any) {
    const res = await fetch(`${BASE_URL}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error || "Login failed");
    }
    return res.json();
  },

  async register(payload: any) {
    const res = await fetch(`${BASE_URL}/api/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error || "Registration failed");
    }
    return res.json();
  },

  // Stocks
  async getStocks() {
    const res = await fetch(`${BASE_URL}/api/stocks`, {
      headers: getHeaders(),
    });
    if (!res.ok) throw new Error("Failed to fetch stocks");
    return res.json();
  },

  async getStock(symbol: string) {
    const res = await fetch(`${BASE_URL}/api/stocks/${symbol}`, {
      headers: getHeaders(),
    });
    if (!res.ok) throw new Error(`Stock ${symbol} not found`);
    return res.json();
  },

  async getHistory(symbol: string, days = 30) {
    const res = await fetch(`${BASE_URL}/api/stocks/history/${symbol}?days=${days}`, {
      headers: getHeaders(),
    });
    if (!res.ok) throw new Error("Failed to fetch historical data");
    return res.json();
  },

  // AI Stock Predictions
  async predictStock(symbol: string, duration: number) {
    const res = await fetch(`${BASE_URL}/api/predict`, {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify({ symbol, duration }),
    });
    if (!res.ok) throw new Error("Prediction calculation failed");
    return res.json();
  },

  // Investment Calculator
  async calculateInvestment(symbol: string, amount: number) {
    const res = await fetch(`${BASE_URL}/api/investment/calculate`, {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify({ symbol, amount }),
    });
    if (!res.ok) throw new Error("Investment return calculation failed");
    return res.json();
  },

  // Candidate Details Form
  async submitCandidate(payload: any) {
    const res = await fetch(`${BASE_URL}/api/candidate`, {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error("Candidate details submission failed");
    return res.json();
  },

  // Investor Profile Portfolio
  async getInvestorProfile() {
    const res = await fetch(`${BASE_URL}/api/investor/profile`, {
      headers: getHeaders(),
    });
    if (!res.ok) {
      if (res.status === 401 || res.status === 403) {
        throw new Error("UNAUTHORIZED");
      }
      throw new Error("Failed to load investor profile");
    }
    return res.json();
  },
};
