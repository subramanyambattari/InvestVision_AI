"use client";

import React, { useState } from "react";
import { Sparkles, Mail, Loader2, CheckCircle2, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setLoading(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setSuccess(true);
      } else {
        setErrorMsg(data.error || "Failed to send reset instructions.");
      }
    } catch (err) {
      setErrorMsg("An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-zinc-50 dark:bg-zinc-950 relative p-4 overflow-hidden transition-colors duration-300">
      <ThemeToggle />
      {/* Background gradients */}
      <div className="absolute top-[-10%] left-[-15%] w-[50%] h-[50%] bg-violet-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-15%] w-[50%] h-[50%] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[30%] h-[30%] bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Forgot Password Card */}
      <div className="w-full max-w-md relative animate-in zoom-in-95 fade-in duration-300">
        
        {/* Glow Top border */}
        <div className="absolute -inset-px rounded-2xl bg-gradient-to-b from-violet-500/30 via-transparent to-blue-500/15 pointer-events-none z-0" />

        <div className="relative z-10 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-2xl rounded-2xl border border-zinc-200 dark:border-white/[0.08] shadow-2xl dark:shadow-[0_32px_80px_rgba(0,0,0,0.6)] overflow-hidden transition-colors duration-300">
          
          <div className="absolute top-0 left-0 w-full h-[1.5px] bg-gradient-to-r from-violet-500/0 via-violet-400 to-blue-500/0" />

          <div className="text-center pt-9 pb-5 px-8">
            <div className="flex items-center justify-center gap-2 mb-3">
              <div className="relative">
                <Sparkles className="h-5 w-5 text-violet-500 dark:text-violet-400 animate-pulse" />
                <div className="absolute inset-0 bg-violet-400/20 blur-md rounded-full" />
              </div>
              <span className="font-black text-lg tracking-tight bg-gradient-to-r from-zinc-900 via-zinc-700 to-zinc-500 dark:from-white dark:via-white/90 dark:to-zinc-400 bg-clip-text text-transparent">
                InvestVision Pro
              </span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-white transition-colors">Reset Password</h1>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1.5 transition-colors">
              Provide your email to receive secure password recovery credentials
            </p>
          </div>

          <div className="px-8 pb-6 space-y-5">
            {success ? (
              <div className="py-6 flex flex-col items-center justify-center text-center gap-3 animate-in fade-in duration-300">
                <div className="p-3 rounded-full bg-green-500/10 text-green-500 border border-green-500/20">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h4 className="font-bold text-sm text-zinc-900 dark:text-white">Recovery Email Dispatched!</h4>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 max-w-xs leading-relaxed">
                  If the email address <span className="font-semibold text-zinc-900 dark:text-white">{email}</span> matches an existing analyst credentials file, you will receive password reset instructions shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {errorMsg && (
                  <p className="text-center text-[10px] font-bold text-rose-600 dark:text-rose-400 bg-rose-100 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/20 py-1.5 rounded-lg">
                    {errorMsg}
                  </p>
                )}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-500 block pl-1 transition-colors">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400 dark:text-zinc-500 pointer-events-none transition-colors" />
                    <input
                      required
                      type="email"
                      placeholder="name@company.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      readOnly
                      onFocus={(e) => e.target.removeAttribute('readonly')}
                      autoComplete="off"
                      className="w-full pl-10 pr-4 h-10 rounded-xl bg-zinc-100/50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-white/[0.08] text-zinc-900 dark:text-white text-xs placeholder:text-zinc-400 dark:placeholder:text-zinc-600 outline-none focus:border-violet-500/60 focus:ring-2 focus:ring-violet-500/20 transition-all duration-200 dark:[&:-webkit-autofill]:!shadow-[0_0_0_1000px_#18181b_inset] dark:[&:-webkit-autofill]:![-webkit-text-fill-color:#ffffff]"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading || !email}
                  className="w-full h-11 mt-2 rounded-xl font-bold text-xs cursor-pointer relative overflow-hidden group disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-blue-600 group-hover:from-violet-500 group-hover:to-blue-500 transition-all duration-300" />
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-r from-violet-400/20 to-blue-400/20 blur-xl transition-all duration-300" />
                  <span className="relative flex items-center justify-center gap-2 text-white">
                    {loading && <Loader2 className="h-4 w-4 animate-spin" />}
                    Send Recovery Instructions
                  </span>
                </button>
              </form>
            )}
          </div>

          <div className="px-8 pb-7 flex justify-center border-t border-zinc-200 dark:border-white/[0.05] pt-4 transition-colors">
            <Link 
              href="/login" 
              className="flex items-center gap-2 font-bold text-zinc-500 hover:text-violet-600 dark:hover:text-violet-400 transition-colors hover:underline"
            >
              <ArrowLeft className="h-4 w-4" /> Back to Sign In
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
