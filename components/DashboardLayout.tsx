"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { 
  TrendingUp, 
  LayoutDashboard, 
  LineChart, 
  PieChart, 
  UserCheck, 
  Briefcase, 
  Info, 
  ShieldAlert, 
  LogOut, 
  LogIn,
  Sun,
  Moon,
  Menu,
  X,
  User as UserIcon,
  Shield
} from "lucide-react";

interface LayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: LayoutProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [darkMode, setDarkMode] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    // Read user from localStorage
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }

    // Apply dark class
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    router.push("/login");
  };

  const navItems = [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "AI Predictions", href: "/predict", icon: LineChart },
    { name: "Investment ROI", href: "/investment", icon: PieChart },
    { name: "My Portfolio", href: "/investor", icon: Briefcase },
    { name: "Verification Form", href: "/candidate-details", icon: UserCheck },
    { name: "Admin Portal", href: "/admin", icon: Shield },
    { name: "System About", href: "/about-data", icon: Info },
    { name: "Policies & Terms", href: "/policy", icon: ShieldAlert },
  ];

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-300 ${darkMode ? "bg-zinc-950 text-zinc-100" : "bg-zinc-50 text-zinc-900"}`}>
      
      {/* Top Header */}
      <header className={`sticky top-0 z-40 flex items-center justify-between px-6 py-4 border-b backdrop-blur-md ${darkMode ? "bg-zinc-950/80 border-zinc-800" : "bg-white/80 border-zinc-200"}`}>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
            className="p-1 md:hidden rounded-lg hover:bg-zinc-200 dark:hover:bg-zinc-800"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          <Link href="/" className="flex items-center gap-2 font-bold text-xl tracking-tight text-emerald-500">
            <TrendingUp className="animate-pulse" />
            <span>SmartStock <span className="font-light text-zinc-400 dark:text-zinc-500 text-base">AI</span></span>
          </Link>
        </div>

        <div className="flex items-center gap-4">
          {/* Theme Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`p-2 rounded-xl border transition-all ${darkMode ? "border-zinc-800 hover:bg-zinc-900 text-amber-400" : "border-zinc-200 hover:bg-zinc-100 text-zinc-700"}`}
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* User Profile */}
          {user ? (
            <div className="flex items-center gap-3">
              <div className="hidden sm:flex flex-col text-right">
                <span className="text-sm font-semibold">{user.username}</span>
                <span className="text-xs text-zinc-400 dark:text-zinc-500">{user.email}</span>
              </div>
              <div className="h-10 w-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 flex items-center justify-center font-bold">
                {user.username.charAt(0).toUpperCase()}
              </div>
              <button
                onClick={handleLogout}
                className="p-2 rounded-xl text-red-500 hover:bg-red-500/10 border border-transparent hover:border-red-500/20 transition-all"
                title="Logout"
              >
                <LogOut size={18} />
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className="flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white transition-all shadow-md shadow-emerald-500/20"
            >
              <LogIn size={16} />
              <span>Login</span>
            </Link>
          )}
        </div>
      </header>

      {/* Main Body Layout */}
      <div className="flex flex-1 relative">
        
        {/* Sidebar Left Desktop */}
        <aside className={`hidden md:flex flex-col w-64 border-r p-6 gap-2 shrink-0 ${darkMode ? "bg-zinc-950/40 border-zinc-900" : "bg-white/40 border-zinc-200"}`}>
          <div className="text-xs font-semibold tracking-wider text-zinc-400 uppercase mb-4 px-3">
            Core Navigation
          </div>
          <nav className="flex flex-col gap-1.5 flex-1">
            {navItems.map((item) => {
              const active = pathname === item.href;
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                    active 
                      ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/20" 
                      : darkMode 
                        ? "text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900/50" 
                        : "text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100"
                  }`}
                >
                  <Icon size={18} />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </aside>

        {/* Mobile Slide-Out Drawer Sidebar */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 md:hidden flex">
            {/* Backdrop */}
            <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)} />
            
            {/* Drawer */}
            <aside className={`relative z-10 flex flex-col w-64 h-full p-6 gap-4 ${darkMode ? "bg-zinc-950 border-r border-zinc-900" : "bg-white border-r border-zinc-200"}`}>
              <div className="flex items-center justify-between mb-4">
                <span className="font-bold text-lg text-emerald-500">Navigation</span>
                <button onClick={() => setMobileMenuOpen(false)} className="p-1 rounded-lg hover:bg-zinc-800">
                  <X size={20} />
                </button>
              </div>
              <nav className="flex flex-col gap-1.5 flex-1">
                {navItems.map((item) => {
                  const active = pathname === item.href;
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                        active 
                          ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/20" 
                          : darkMode 
                            ? "text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900" 
                            : "text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100"
                      }`}
                    >
                      <Icon size={18} />
                      <span>{item.name}</span>
                    </Link>
                  );
                })}
              </nav>
            </aside>
          </div>
        )}

        {/* Content Panel */}
        <main className="flex-1 p-6 md:p-10 overflow-y-auto max-w-full">
          {children}
        </main>
      </div>
    </div>
  );
}
