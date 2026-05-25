"use client";

import React, { useState, useEffect } from "react";
import DashboardLayout from "../../components/DashboardLayout";
import { 
  Users, 
  FileText, 
  Search, 
  RefreshCw, 
  CheckCircle2, 
  XCircle, 
  AlertCircle,
  Mail,
  Lock,
  UserCheck
} from "lucide-react";

export default function AdminPage() {
  const [clients, setClients] = useState<any[]>([]);
  const [kycList, setKycList] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<"clients" | "kyc">("clients");
  const [selectedKyc, setSelectedKyc] = useState<any>(null);
  const [successMessage, setSuccessMessage] = useState("");

  const fetchData = async () => {
    setLoading(true);
    const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8081";
    try {
      // 1. Fetch clients
      const clientsRes = await fetch(`${apiBaseUrl}/api/admin/clients`);
      const clientsData = await clientsRes.json();
      setClients(clientsData);

      // 2. Fetch KYC
      const kycRes = await fetch(`${apiBaseUrl}/api/admin/kyc`);
      const kycData = await kycRes.json();
      setKycList(kycData);
    } catch (err) {
      console.error("Failed to load admin data", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleAction = (fullName: string, action: string) => {
    setSuccessMessage(`Verification request for ${fullName} successfully ${action}!`);
    setTimeout(() => setSuccessMessage(""), 4000);
  };

  const filteredClients = clients.filter(
    (c) =>
      c.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredKyc = kycList.filter(
    (k) =>
      k.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      k.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (k.panNumber && k.panNumber.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <DashboardLayout>
      <div className="flex flex-col gap-8 max-w-7xl mx-auto">
        
        {/* Header */}
        <section className="relative overflow-hidden p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-lg">
          <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl" />
          <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight mb-2">Compliance & Admin Control Ledger</h1>
              <p className="text-zinc-500 dark:text-zinc-400 max-w-xl">
                Audit registered customer profiles, credentials, and verify regulatory KYC documents.
              </p>
            </div>
            <button 
              onClick={fetchData}
              className="flex items-center gap-2 px-5 py-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 hover:bg-zinc-100 dark:hover:bg-zinc-900 text-sm font-semibold transition-all shadow-md shadow-black/5"
            >
              <RefreshCw size={16} />
              <span>Refresh Registry</span>
            </button>
          </div>
        </section>

        {successMessage && (
          <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm flex items-center gap-3 animate-fade-in">
            <CheckCircle2 size={18} />
            <span className="font-semibold">{successMessage}</span>
          </div>
        )}

        {/* Control Center Tabs & Search */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex p-1.5 bg-zinc-100 dark:bg-zinc-900 rounded-2xl border border-zinc-200/50 dark:border-zinc-800/80">
            <button
              onClick={() => setActiveTab("clients")}
              className={`flex items-center gap-2.5 px-6 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                activeTab === "clients"
                  ? "bg-white dark:bg-zinc-800 text-emerald-500 dark:text-emerald-400 shadow-md shadow-black/10"
                  : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200"
              }`}
            >
              <Users size={16} />
              <span>Client Database ({clients.length})</span>
            </button>
            <button
              onClick={() => setActiveTab("kyc")}
              className={`flex items-center gap-2.5 px-6 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                activeTab === "kyc"
                  ? "bg-white dark:bg-zinc-800 text-emerald-500 dark:text-emerald-400 shadow-md shadow-black/10"
                  : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200"
              }`}
            >
              <UserCheck size={16} />
              <span>Investor KYC ({kycList.length})</span>
            </button>
          </div>

          <div className="relative w-full md:w-80">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" />
            <input
              type="text"
              placeholder={activeTab === "clients" ? "Search clients by name, email..." : "Search KYC by name, PAN, email..."}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 rounded-2xl text-sm focus:outline-none focus:border-emerald-500 transition-all text-zinc-900 dark:text-white"
            />
          </div>
        </div>

        {/* Data Loading */}
        {loading ? (
          <div className="py-24 text-center text-zinc-400 flex flex-col items-center gap-3">
            <RefreshCw size={32} className="animate-spin text-emerald-500" />
            <span>Retrieving secure registry logs...</span>
          </div>
        ) : (
          <>
            {activeTab === "clients" && (
              <div className="p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-lg flex flex-col gap-6 overflow-hidden">
                <h2 className="text-lg font-bold tracking-tight flex items-center gap-2">
                  <Users size={20} className="text-emerald-500" />
                  <span>Registered Client Accounts</span>
                </h2>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-zinc-100 dark:border-zinc-800 text-xs font-bold text-zinc-400 uppercase tracking-wider">
                        <th className="pb-3">Client User</th>
                        <th className="pb-3">Email Address</th>
                        <th className="pb-3">Account ID</th>
                        <th className="pb-3">Security Role</th>
                        <th className="pb-3">Hashed Password Payload</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredClients.map((client, idx) => (
                        <tr key={idx} className="border-b border-zinc-100 dark:border-zinc-850 hover:bg-zinc-950/20 transition-all">
                          <td className="py-4 font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                            <div className="h-7 w-7 rounded-lg bg-emerald-500/10 text-emerald-500 flex items-center justify-center font-bold text-xs uppercase">
                              {client.username.charAt(0)}
                            </div>
                            <span>{client.username}</span>
                          </td>
                          <td className="py-4 font-semibold text-zinc-600 dark:text-zinc-350">
                            <span className="flex items-center gap-1.5">
                              <Mail size={13} className="text-zinc-500" />
                              {client.email}
                            </span>
                          </td>
                          <td className="py-4 font-mono text-xs text-zinc-400">{client.id}</td>
                          <td className="py-4">
                            <span className="px-2 py-0.5 rounded-md text-[10px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 uppercase tracking-wider">
                              {client.role || "ROLE_USER"}
                            </span>
                          </td>
                          <td className="py-4 font-mono text-xs text-red-400/80 truncate max-w-[200px]" title={client.password}>
                            <span className="flex items-center gap-1.5">
                              <Lock size={12} className="text-red-500/70" />
                              {client.password}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === "kyc" && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                
                {/* KYC Request Directory */}
                <div className="lg:col-span-2 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-lg flex flex-col gap-6 overflow-hidden">
                  <h2 className="text-lg font-bold tracking-tight flex items-center gap-2">
                    <UserCheck size={20} className="text-emerald-500" />
                    <span>Compliance Verification Requests</span>
                  </h2>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead>
                        <tr className="border-b border-zinc-100 dark:border-zinc-800 text-xs font-bold text-zinc-400 uppercase tracking-wider">
                          <th className="pb-3">Compliance Name</th>
                          <th className="pb-3">PAN Card/Tax ID</th>
                          <th className="pb-3">Age</th>
                          <th className="pb-3">Phone</th>
                          <th className="pb-3 text-right">KYC Record</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredKyc.map((kyc, idx) => (
                          <tr key={idx} className="border-b border-zinc-100 dark:border-zinc-850 hover:bg-zinc-950/20 transition-all">
                            <td className="py-4 font-bold text-zinc-900 dark:text-white flex flex-col">
                              <span>{kyc.fullName}</span>
                              <span className="text-xs font-normal text-zinc-400">{kyc.email}</span>
                            </td>
                            <td className="py-4 font-semibold font-mono text-zinc-400">{kyc.panNumber || "N/A"}</td>
                            <td className="py-4 font-semibold text-zinc-400">{kyc.age || "N/A"} Yrs</td>
                            <td className="py-4 text-xs text-zinc-400">{kyc.phoneNumber || "N/A"}</td>
                            <td className="py-4 text-right">
                              <button
                                onClick={() => setSelectedKyc(kyc)}
                                className="px-3 py-1.5 rounded-lg border border-emerald-500/20 hover:border-emerald-500/50 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 font-bold text-xs transition-all"
                              >
                                View Document
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Selected KYC detail/Document Inspector Card */}
                <div className="lg:col-span-1">
                  {selectedKyc ? (
                    <div className="p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-lg flex flex-col gap-6">
                      <div className="flex items-center justify-between">
                        <h2 className="text-lg font-bold tracking-tight flex items-center gap-2">
                          <FileText size={20} className="text-emerald-500" />
                          <span>KYC Document Vault</span>
                        </h2>
                        <button
                          onClick={() => setSelectedKyc(null)}
                          className="text-xs font-bold text-zinc-500 hover:text-zinc-350"
                        >
                          Clear
                        </button>
                      </div>

                      <div className="flex flex-col gap-4 text-sm leading-relaxed">
                        <div className="flex flex-col bg-zinc-50 dark:bg-zinc-955 p-4 border border-zinc-100 dark:border-zinc-800/80 rounded-2xl">
                          <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Document Name</span>
                          <span className="font-bold text-white mt-1 select-all">{selectedKyc.fullName}_ID_Verification</span>
                          <span className="text-[10px] text-zinc-500 mt-1 select-all font-mono">ID: {selectedKyc.id}</span>
                        </div>

                        <div className="flex flex-col gap-1.5 text-xs text-zinc-400 dark:text-zinc-500">
                          <div className="flex items-center justify-between py-1 border-b border-zinc-100 dark:border-zinc-800">
                            <span>Compliance Full Name:</span>
                            <span className="font-bold text-zinc-300">{selectedKyc.fullName}</span>
                          </div>
                          <div className="flex items-center justify-between py-1 border-b border-zinc-100 dark:border-zinc-800">
                            <span>Phone Number:</span>
                            <span className="font-semibold text-zinc-300">{selectedKyc.phoneNumber || "N/A"}</span>
                          </div>
                          <div className="flex items-center justify-between py-1 border-b border-zinc-100 dark:border-zinc-800">
                            <span>Age Verification:</span>
                            <span className="font-semibold text-zinc-300">{selectedKyc.age || "N/A"} Yrs</span>
                          </div>
                          <div className="flex items-center justify-between py-1 border-b border-zinc-100 dark:border-zinc-800">
                            <span>PAN Number / Tax ID:</span>
                            <span className="font-mono font-bold text-zinc-300">{selectedKyc.panNumber || "N/A"}</span>
                          </div>
                          <div className="flex flex-col py-1">
                            <span>Address Verified:</span>
                            <span className="font-semibold text-zinc-400 mt-1 leading-snug">{selectedKyc.address || "N/A"}</span>
                          </div>
                        </div>

                        <div className="flex flex-col bg-zinc-50 dark:bg-zinc-955 p-4 border border-zinc-100 dark:border-zinc-800/80 rounded-2xl">
                          <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2">Uploaded Document Path</span>
                          <span className="font-mono text-[10px] text-emerald-400 truncate select-all">{selectedKyc.documentPath || "No document file uploaded"}</span>
                        </div>

                        {/* Interactive Verification Buttons */}
                        <div className="grid grid-cols-2 gap-3 pt-2">
                          <button
                            onClick={() => handleAction(selectedKyc.fullName, "Approved")}
                            className="flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold transition-all shadow-md shadow-emerald-500/20"
                          >
                            <CheckCircle2 size={14} />
                            <span>Approve KYC</span>
                          </button>
                          <button
                            onClick={() => handleAction(selectedKyc.fullName, "Rejected")}
                            className="flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-red-500 hover:bg-red-600 text-white text-xs font-bold transition-all shadow-md shadow-red-500/20"
                          >
                            <XCircle size={14} />
                            <span>Reject KYC</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-lg text-center text-zinc-400/80 flex flex-col items-center justify-center min-h-[300px]">
                      <AlertCircle size={28} className="text-zinc-500 mb-2.5" />
                      <p className="text-sm font-semibold">Inspection Vault Closed</p>
                      <p className="text-xs text-zinc-400 mt-1.5 max-w-[200px] leading-snug">
                        Select a compliance candidate record from the verification table list to review documents.
                      </p>
                    </div>
                  )}
                </div>

              </div>
            )}
          </>
        )}

      </div>
    </DashboardLayout>
  );
}
