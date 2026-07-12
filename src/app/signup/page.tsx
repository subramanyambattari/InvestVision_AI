"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useInvestStore } from "@/store/useInvestStore";
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sparkles, Mail, Lock, Eye, EyeOff, User, Loader2 } from "lucide-react";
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
      // Register the user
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

      // Auto login after successful registration
      const loginRes = await signIn("credentials", {
        redirect: false,
        email,
        password,
      });

      if (loginRes?.error) {
        setErrorMsg("Failed to sign in automatically. Please sign in manually.");
        setLoading(false);
      } else {
        router.push("/dashboard");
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
    <div className="min-h-screen w-full flex items-center justify-center bg-black relative p-4 overflow-hidden">
      <ThemeToggle />
      {/* Background gradients */}
      <div className="absolute top-[-10%] left-[-15%] w-[50%] h-[50%] bg-purple-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-15%] w-[50%] h-[50%] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Auth Card */}
      <Card className="w-full max-w-md border border-border/80 bg-background/65 backdrop-blur-2xl rounded-2xl shadow-2xl relative overflow-hidden animate-in zoom-in-95 duration-300">
        
        {/* Glow Top border */}
        <div className="absolute top-0 left-0 w-full h-[1.5px] bg-gradient-to-r from-purple-500 via-primary to-blue-500 animate-pulse" />

        <CardHeader className="text-center pt-8 pb-4">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Sparkles className="h-6 w-6 text-primary animate-pulse" />
            <span className="font-black text-xl tracking-tight bg-gradient-to-r from-foreground via-foreground/90 to-muted-foreground bg-clip-text text-transparent">
              InvestVision Pro
            </span>
          </div>
          <CardTitle className="text-2xl font-bold tracking-tight">Create Workspace Account</CardTitle>
          <CardDescription className="text-xs text-muted-foreground mt-1">
            Access secure AI investment intelligence pipeline tools
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          {/* Social OAuth buttons */}
          <div className="grid grid-cols-2 gap-3">
            <Button
              variant="outline"
              type="button"
              disabled={loading}
              onClick={() => handleOAuthLogin("google")}
              className="h-10 rounded-xl border-border/60 bg-muted/10 hover:bg-muted/30 flex items-center justify-center gap-2 text-xs font-semibold cursor-pointer"
            >
              {loading && authMethod === "google" ? (
                <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
              ) : (
                <svg className="h-4 w-4" viewBox="0 0 24 24">
                  <path
                    fill="#EA4335"
                    d="M12 5.04c1.66 0 3.2.57 4.38 1.69l3.27-3.27C17.68 1.54 14.98 1 12 1 7.35 1 3.37 3.67 1.39 7.56l3.85 2.99c.92-2.76 3.5-4.51 6.76-4.51z"
                  />
                  <path
                    fill="#4285F4"
                    d="M23.49 12.27c0-.81-.07-1.59-.2-2.36H12v4.51h6.46c-.29 1.48-1.14 2.73-2.4 3.58l3.76 2.91c2.2-2.03 3.67-5.02 3.67-8.64z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.24 14.55c-.24-.72-.38-1.5-.38-2.3s.14-1.58.38-2.3L1.39 7.56C.5 9.36 0 11.36 0 13.5s.5 4.14 1.39 5.94l3.85-2.89z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c3.24 0 5.97-1.07 7.96-2.91l-3.76-2.91c-1.1.74-2.51 1.18-4.2 1.18-3.26 0-5.84-2.25-6.76-5.01l-3.85 2.99C3.37 20.33 7.35 23 12 23z"
                  />
                </svg>
              )}
              Google
            </Button>
            <Button
              variant="outline"
              type="button"
              disabled={loading}
              onClick={() => handleOAuthLogin("github")}
              className="h-10 rounded-xl border-border/60 bg-muted/10 hover:bg-muted/30 flex items-center justify-center gap-2 text-xs font-semibold cursor-pointer"
            >
              {loading && authMethod === "github" ? (
                <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
              ) : (
                <svg className="h-4 w-4 fill-foreground" viewBox="0 0 24 24">
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                </svg>
              )}
              GitHub
            </Button>
          </div>

          <div className="relative flex items-center justify-center my-2">
            <div className="absolute w-full border-t border-border/40" />
            <span className="relative bg-background px-3 text-[10px] uppercase font-bold text-muted-foreground tracking-wider z-10">
              Or Register With
            </span>
          </div>

          {errorMsg && (
            <p className="text-center text-[10px] font-bold text-rose-500 bg-rose-500/10 border border-rose-500/20 py-1.5 rounded-lg animate-shake">
              {errorMsg}
            </p>
          )}

          {/* Registration form */}
          <form onSubmit={handleEmailSignUp} className="space-y-3">
            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block pl-1">
                Full Name
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  required
                  type="text"
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  readOnly
                  onFocus={(e) => e.target.removeAttribute('readonly')}
                  autoComplete="off"
                  className="pl-10 h-10 rounded-xl bg-muted/10 border-border/50 text-xs focus-visible:ring-primary/40"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block pl-1">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  required
                  type="email"
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  readOnly
                  onFocus={(e) => e.target.removeAttribute('readonly')}
                  autoComplete="off"
                  className="pl-10 h-10 rounded-xl bg-muted/10 border-border/50 text-xs focus-visible:ring-primary/40 [&:-webkit-autofill]:!shadow-[0_0_0_1000px_#09090b_inset] [&:-webkit-autofill]:![-webkit-text-fill-color:#e4e4e7] [&:-webkit-autofill]:!border-zinc-700"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block pl-1">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  required
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  readOnly
                  onFocus={(e) => e.target.removeAttribute('readonly')}
                  autoComplete="new-password"
                  className="pl-10 pr-10 h-10 rounded-xl bg-muted/10 border-border/50 text-xs focus-visible:ring-primary/40"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground hover:text-foreground cursor-pointer flex items-center justify-center"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block pl-1">
                Confirm Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  required
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  readOnly
                  onFocus={(e) => e.target.removeAttribute('readonly')}
                  autoComplete="new-password"
                  className="pl-10 h-10 rounded-xl bg-muted/10 border-border/50 text-xs focus-visible:ring-primary/40"
                />
              </div>
            </div>

            <Button
              type="submit"
              disabled={loading || !name || !email || !password || !confirmPassword}
              className="w-full h-10 rounded-xl font-bold text-xs cursor-pointer bg-primary hover:bg-primary/95 text-primary-foreground shadow-lg hover:shadow-primary/20 transition-all flex items-center justify-center gap-2 mt-2"
            >
              {loading && authMethod === "email" && <Loader2 className="h-4 w-4 animate-spin" />}
              Register Workspace Account
            </Button>
          </form>
        </CardContent>

        <CardFooter className="pb-8 pt-2 flex justify-center text-xs">
          <span className="text-muted-foreground">
            Already have an account?{" "}
            <Link href="/login" className="font-bold text-primary hover:underline">
              Sign In here
            </Link>
          </span>
        </CardFooter>
      </Card>
    </div>
  );
}
