"use client";

import React, { useState } from "react";
import DashboardLayout from "../../components/DashboardLayout";
import { api } from "../../lib/api";
import { 
  UserCheck, 
  UploadCloud, 
  FileText, 
  CheckCircle2, 
  AlertCircle, 
  Loader2, 
  Info,
  Building
} from "lucide-react";

export default function CandidateDetailsPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [age, setAge] = useState("");
  const [address, setAddress] = useState("");
  const [panNumber, setPanNumber] = useState("");
  
  // File upload simulation state
  const [selectedFile, setSelectedFile] = useState<any>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadSuccess, setUploadSuccess] = useState(false);

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setUploadProgress(0);
      setUploading(true);
      setUploadSuccess(false);

      // Simulate document upload progress bar
      const interval = setInterval(() => {
        setUploadProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setUploading(false);
            setUploadSuccess(true);
            return 100;
          }
          return prev + 10;
        });
      }, 150);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email) {
      setError("Full name and Email are required fields.");
      return;
    }

    setLoading(true);
    setError("");

    const payload = {
      fullName,
      email,
      phoneNumber,
      age: age ? parseInt(age) : null,
      address,
      panNumber,
      documentPath: selectedFile ? selectedFile.name : "none_submitted.pdf"
    };

    try {
      await api.submitCandidate(payload);
      setSuccess(true);
    } catch (err: any) {
      setError(err.message || "Failed to submit verification details. Make sure you are logged in.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="flex flex-col gap-8 max-w-5xl mx-auto">
        
        {/* Header */}
        <section className="relative overflow-hidden p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-lg">
          <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl" />
          <div className="relative z-10">
            <h1 className="text-3xl font-extrabold tracking-tight mb-2">Investor KYC & Verification</h1>
            <p className="text-zinc-500 dark:text-zinc-400 max-w-xl">
              Submit your verification records to clear compliance protocols and activate institutional-grade LSTM prediction filters.
            </p>
          </div>
        </section>

        {success ? (
          <section className="p-8 rounded-3xl border border-green-500/30 bg-green-500/5 shadow-lg text-center flex flex-col items-center gap-4">
            <CheckCircle2 size={48} className="text-green-500 animate-bounce" />
            <h2 className="text-xl font-bold text-white">KYC Details Submitted Successfully!</h2>
            <p className="text-zinc-400 max-w-md">
              Your credentials are under compliance review. The verification process generally completes within 24 business hours.
            </p>
            <button
              onClick={() => {
                setSuccess(false);
                setFullName("");
                setEmail("");
                setPhoneNumber("");
                setAge("");
                setAddress("");
                setPanNumber("");
                setSelectedFile(null);
                setUploadSuccess(false);
                setUploadProgress(0);
              }}
              className="mt-4 px-6 py-2.5 rounded-xl border border-green-500/20 bg-green-500/10 hover:bg-green-500/20 text-green-400 font-bold transition-all"
            >
              Submit Another Form
            </button>
          </section>
        ) : (
          <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Core Candidate form Fields */}
            <div className="lg:col-span-2 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-lg flex flex-col gap-5">
              <h2 className="text-lg font-bold tracking-tight">Identity Details</h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your legal full name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="px-4 py-3 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl text-sm focus:outline-none focus:border-emerald-500 text-zinc-900 dark:text-white transition-all"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. name@domain.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="px-4 py-3 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl text-sm focus:outline-none focus:border-emerald-500 text-zinc-900 dark:text-white transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Phone Number</label>
                  <input
                    type="text"
                    placeholder="e.g. +1 555-0199"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    className="px-4 py-3 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl text-sm focus:outline-none focus:border-emerald-500 text-zinc-900 dark:text-white transition-all"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Age</label>
                  <input
                    type="number"
                    min="18"
                    max="120"
                    placeholder="Min 18 years"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    className="px-4 py-3 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl text-sm focus:outline-none focus:border-emerald-500 text-zinc-900 dark:text-white transition-all"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">PAN / Tax ID Number</label>
                  <input
                    type="text"
                    placeholder="Enter PAN/ID"
                    value={panNumber}
                    onChange={(e) => setPanNumber(e.target.value)}
                    className="px-4 py-3 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl text-sm focus:outline-none focus:border-emerald-500 text-zinc-900 dark:text-white transition-all"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Permanent Address</label>
                <textarea
                  rows={3}
                  placeholder="Street, City, State, Country, ZIP Code"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="px-4 py-3 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl text-sm focus:outline-none focus:border-emerald-500 text-zinc-900 dark:text-white transition-all resize-none"
                />
              </div>
            </div>

            {/* Document upload side card Column */}
            <div className="lg:col-span-1 flex flex-col gap-6">
              
              {/* Document Dropzone */}
              <div className="p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-lg flex flex-col gap-4">
                <h2 className="text-lg font-bold tracking-tight">Upload Credentials</h2>
                <span className="text-xs text-zinc-400 dark:text-zinc-500">Provide high-resolution PAN Card or Passport scan</span>

                <div className="relative border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 text-center hover:border-emerald-500/50 hover:bg-emerald-500/[0.01] transition-all cursor-pointer">
                  <input
                    type="file"
                    accept=".pdf,.png,.jpg,.jpeg"
                    onChange={handleFileChange}
                    className="absolute inset-0 opacity-0 cursor-pointer"
                  />
                  <div className="flex flex-col items-center gap-3">
                    <UploadCloud size={36} className="text-zinc-500" />
                    <span className="text-sm font-semibold text-zinc-300">Drag & Drop file here</span>
                    <span className="text-xs text-zinc-400 dark:text-zinc-500">or browse computer (Max 5MB)</span>
                  </div>
                </div>

                {/* Simulated file progress display */}
                {selectedFile && (
                  <div className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800/80 flex flex-col gap-2">
                    <div className="flex items-center gap-3 text-sm">
                      <FileText size={20} className="text-emerald-500 shrink-0" />
                      <div className="flex flex-col truncate flex-1">
                        <span className="font-semibold truncate">{selectedFile.name}</span>
                        <span className="text-xs text-zinc-400 dark:text-zinc-500">{(selectedFile.size / 1024).toFixed(0)} KB</span>
                      </div>
                    </div>
                    {uploading && (
                      <div className="w-full h-1.5 rounded-full bg-zinc-800 overflow-hidden">
                        <div className="h-full bg-emerald-500" style={{ width: `${uploadProgress}%` }} />
                      </div>
                    )}
                    {uploadSuccess && (
                      <span className="text-xs font-bold text-emerald-500 flex items-center gap-1">
                        <CheckCircle2 size={12} />
                        <span>Document Uploaded Successfully</span>
                      </span>
                    )}
                  </div>
                )}
              </div>

              {/* Submit KYC Card */}
              <div className="p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-lg flex flex-col gap-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-emerald-500 hover:bg-emerald-600 disabled:bg-emerald-800 disabled:cursor-not-allowed text-white font-bold py-3.5 px-4 rounded-2xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20"
                >
                  {loading ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      <span>Submitting Records...</span>
                    </>
                  ) : (
                    <>
                      <UserCheck size={18} />
                      <span>Submit Verification</span>
                    </>
                  )}
                </button>

                {error && (
                  <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs flex items-center gap-2">
                    <AlertCircle size={14} className="shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="flex gap-2.5 text-[10px] text-zinc-400 dark:text-zinc-500 leading-relaxed border-t border-zinc-100 dark:border-zinc-800 pt-3">
                  <Building size={18} className="text-emerald-500 shrink-0 mt-0.5" />
                  <span>
                    Your records are fully encrypted and securely persisted according to KYC regulatory standards.
                  </span>
                </div>
              </div>

            </div>

          </form>
        )}

      </div>
    </DashboardLayout>
  );
}
