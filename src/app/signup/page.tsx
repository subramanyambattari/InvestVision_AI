"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Sparkles, Mail, Lock, Eye, EyeOff, User, Loader2, ArrowRight } from "lucide-react";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

export default function SignUpPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [authMethod, setAuthMethod] = useState<"google" | "github" | "email" | null>(null);
  const [errorMsg, setErrorMsg] = useState("");

  const handleEmailSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!name || !email || !password || !confirmPassword) return;
    if (password !== confirmPassword) {
      setErrorMsg("Passwords do not match");
      return;
    }
    if (password.length < 6) {
      setErrorMsg("Password must be at least 6 characters");
      return;
    }

    setLoading(true);
    setAuthMethod("email");

    try {
      const registerRes = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const registerData = await registerRes.json();

      if (!registerRes.ok || !registerData.success) {
        setErrorMsg(registerData.error || "Failed to register account.");
        setLoading(false);
        return;
      }

      const loginRes = await signIn("credentials", {
        redirect: false,
        email,
        password,
      });

      if (loginRes?.error) {
        setErrorMsg("Failed to sign in automatically. Please sign in manually.");
        setLoading(false);
      } else {
        router.replace("/dashboard");
      }
    } catch (err) {
      setErrorMsg("An unexpected error occurred.");
      setLoading(false);
    }
  };

  const handleOAuthLogin = async (provider: "google" | "github") => {
    setLoading(true);
    setAuthMethod(provider);
    setErrorMsg("");
    try {
      await signIn(provider, { callbackUrl: "/dashboard" });
    } catch (err) {
      setErrorMsg(`Failed to connect with ${provider}.`);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-zinc-50 dark:bg-zinc-950 relative p-4 overflow-hidden transition-colors duration-300">
      <ThemeToggle />
      {/* Ambient background glows */}
      <div className="absolute top-[-15%] left-[-10%] w-[55%] h-[55%] bg-violet-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[-15%] right-[-10%] w-[55%] h-[55%] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[30%] h-[30%] bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Auth Card */}
      <div className="w-full max-w-md relative animate-in zoom-in-95 fade-in duration-300">
        {/* Card glow border */}
        <div className="absolute -inset-px rounded-2xl bg-gradient-to-b from-violet-500/30 via-transparent to-blue-500/15 pointer-events-none z-0" />

        <div className="relative z-10 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-2xl rounded-2xl border border-zinc-200 dark:border-white/[0.08] shadow-2xl dark:shadow-[0_32px_80px_rgba(0,0,0,0.6)] overflow-hidden transition-colors duration-300">
          {/* Top shimmer line */}
          <div className="absolute top-0 left-0 w-full h-[1.5px] bg-gradient-to-r from-violet-500/0 via-violet-400 to-blue-500/0" />

          {/* Header */}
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
            <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-white transition-colors">Create Workspace Account</h1>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1.5 transition-colors">
              Access secure AI investment intelligence pipeline tools
            </p>
          </div>

          {/* Content */}
          <div className="px-8 pb-6 space-y-5">
            {/* OAuth Buttons */}
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                disabled={loading}
                onClick={() => handleOAuthLogin("google")}
                className="flex items-center justify-center gap-2 h-10 rounded-xl border border-zinc-200 dark:border-white/10 bg-zinc-100 hover:bg-zinc-200 dark:bg-white/5 dark:hover:bg-white/10 text-zinc-700 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white text-xs font-semibold transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading && authMethod === "google" ? (
                  <Loader2 className="h-4 w-4 animate-spin text-zinc-400" />
                ) : (
                  <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24">
                    <path fill="#EA4335" d="M12 5.04c1.66 0 3.2.57 4.38 1.69l3.27-3.27C17.68 1.54 14.98 1 12 1 7.35 1 3.37 3.67 1.39 7.56l3.85 2.99c.92-2.76 3.5-4.51 6.76-4.51z" />
                    <path fill="#4285F4" d="M23.49 12.27c0-.81-.07-1.59-.2-2.36H12v4.51h6.46c-.29 1.48-1.14 2.73-2.4 3.58l3.76 2.91c2.2-2.03 3.67-5.02 3.67-8.64z" />
                    <path fill="#FBBC05" d="M5.24 14.55c-.24-.72-.38-1.5-.38-2.3s.14-1.58.38-2.3L1.39 7.56C.5 9.36 0 11.36 0 13.5s.5 4.14 1.39 5.94l3.85-2.89z" />
                    <path fill="#34A853" d="M12 23c3.24 0 5.97-1.07 7.96-2.91l-3.76-2.91c-1.1.74-2.51 1.18-4.2 1.18-3.26 0-5.84-2.25-6.76-5.01l-3.85 2.99C3.37 20.33 7.35 23 12 23z" />
                  </svg>
                )}
                Google
              </button>

              <button
                type="button"
                disabled={loading}
                onClick={() => handleOAuthLogin("github")}
                className="flex items-center justify-center gap-2 h-10 rounded-xl border border-zinc-200 dark:border-white/10 bg-zinc-100 hover:bg-zinc-200 dark:bg-white/5 dark:hover:bg-white/10 text-zinc-700 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white text-xs font-semibold transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading && authMethod === "github" ? (
                  <Loader2 className="h-4 w-4 animate-spin text-zinc-400" />
                ) : (
                  <svg className="h-4 w-4 fill-zinc-900 dark:fill-zinc-200 shrink-0 transition-colors" viewBox="0 0 24 24">
                    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                  </svg>
                )}
                GitHub
              </button>
            </div>

            {/* Divider */}
            <div className="relative flex items-center justify-center">
              <div className="absolute w-full border-t border-zinc-200 dark:border-white/[0.07] transition-colors" />
              <span className="relative bg-white dark:bg-zinc-900 px-3 text-[10px] uppercase font-bold text-zinc-400 dark:text-zinc-500 tracking-widest z-10 transition-colors">
                Or Register With
              </span>
            </div>

            {/* Error message */}
            {errorMsg && (
              <p className="text-center text-[10px] font-bold text-rose-600 dark:text-rose-400 bg-rose-100 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/20 py-2 px-3 rounded-xl">
                {errorMsg}
              </p>
            )}

            {/* Registration form */}
            <form onSubmit={handleEmailSignUp} className="space-y-3.5">
              {/* Full Name */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 block pl-0.5 transition-colors">
                  Full Name
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400 dark:text-zinc-500 pointer-events-none transition-colors" />
                  <input
                    required
                    type="text"
                    placeholder="John Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    readOnly
                    onFocus={(e) => e.target.removeAttribute("readonly")}
                    autoComplete="off"
                    className="w-full pl-10 pr-4 h-10 rounded-xl bg-zinc-100/50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-white/[0.08] text-zinc-900 dark:text-white text-xs placeholder:text-zinc-400 dark:placeholder:text-zinc-600 outline-none focus:border-violet-500/60 focus:ring-2 focus:ring-violet-500/20 transition-all duration-200"
                  />
                </div>
              </div>

              {/* Email */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 block pl-0.5 transition-colors">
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
                    onFocus={(e) => e.target.removeAttribute("readonly")}
                    autoComplete="off"
                    className="w-full pl-10 pr-4 h-10 rounded-xl bg-zinc-100/50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-white/[0.08] text-zinc-900 dark:text-white text-xs placeholder:text-zinc-400 dark:placeholder:text-zinc-600 outline-none focus:border-violet-500/60 focus:ring-2 focus:ring-violet-500/20 transition-all duration-200 dark:[&:-webkit-autofill]:!shadow-[0_0_0_1000px_#18181b_inset] dark:[&:-webkit-autofill]:![-webkit-text-fill-color:#ffffff]"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 block pl-0.5 transition-colors">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400 dark:text-zinc-500 pointer-events-none transition-colors" />
                  <input
                    required
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    readOnly
                    onFocus={(e) => e.target.removeAttribute("readonly")}
                    autoComplete="new-password"
                    className="w-full pl-10 pr-11 h-10 rounded-xl bg-zinc-100/50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-white/[0.08] text-zinc-900 dark:text-white text-xs placeholder:text-zinc-400 dark:placeholder:text-zinc-600 outline-none focus:border-violet-500/60 focus:ring-2 focus:ring-violet-500/20 transition-all duration-200"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-400 dark:text-zinc-500 hover:text-zinc-600 dark:hover:text-zinc-300 transition-colors cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {/* Confirm Password */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 block pl-0.5 transition-colors">
                  Confirm Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400 dark:text-zinc-500 pointer-events-none transition-colors" />
                  <input
                    required
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    readOnly
                    onFocus={(e) => e.target.removeAttribute("readonly")}
                    autoComplete="new-password"
                    className="w-full pl-10 pr-4 h-10 rounded-xl bg-zinc-100/50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-white/[0.08] text-zinc-900 dark:text-white text-xs placeholder:text-zinc-400 dark:placeholder:text-zinc-600 outline-none focus:border-violet-500/60 focus:ring-2 focus:ring-violet-500/20 transition-all duration-200"
                  />
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading || !name || !email || !password || !confirmPassword}
                className="w-full h-11 mt-1 rounded-xl font-bold text-xs cursor-pointer relative overflow-hidden group disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-blue-600 group-hover:from-violet-500 group-hover:to-blue-500 transition-all duration-300" />
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-r from-violet-400/20 to-blue-400/20 blur-xl transition-all duration-300" />
                <span className="relative flex items-center justify-center gap-2 text-white">
                  {loading && authMethod === "email" ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <ArrowRight className="h-4 w-4" />
                  )}
                  Register Workspace Account
                </span>
              </button>
            </form>
          </div>

          {/* Footer */}
          <div className="px-8 pb-7 flex justify-center border-t border-zinc-200 dark:border-white/[0.05] pt-4 transition-colors">
            <p className="text-xs text-zinc-500">
              Already have an account?{" "}
              <Link href="/login" className="font-bold text-violet-600 dark:text-violet-400 hover:text-violet-700 dark:hover:text-violet-300 transition-colors">
                Sign In here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
