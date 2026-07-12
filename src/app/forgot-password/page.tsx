"use client";

import React, { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sparkles, Mail, Loader2, CheckCircle2, ArrowLeft } from "lucide-react";
import Link from "next/link";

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
    <div className="min-h-screen w-full flex items-center justify-center bg-black relative p-4 overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-[-10%] left-[-15%] w-[50%] h-[50%] bg-purple-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-15%] w-[50%] h-[50%] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Forgot Password Card */}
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
          <CardTitle className="text-2xl font-bold tracking-tight">Reset Password</CardTitle>
          <CardDescription className="text-xs text-muted-foreground mt-1">
            Provide your email to receive secure password recovery credentials
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          {success ? (
            <div className="py-6 flex flex-col items-center justify-center text-center gap-3 animate-in fade-in duration-300">
              <div className="p-3 rounded-full bg-green-500/10 text-green-500 border border-green-500/20">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h4 className="font-bold text-sm text-foreground">Recovery Email Dispatched!</h4>
              <p className="text-xs text-muted-foreground max-w-xs leading-relaxed">
                If the email address <span className="font-semibold text-foreground">{email}</span> matches an existing analyst credentials file, you will receive password reset instructions shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {errorMsg && (
                <p className="text-center text-[10px] font-bold text-rose-500 bg-rose-500/10 border border-rose-500/20 py-1.5 rounded-lg">
                  {errorMsg}
                </p>
              )}
              <div className="space-y-1.5">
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
                    className="pl-10 h-10 rounded-xl bg-muted/10 border-border/50 text-xs focus-visible:ring-primary/40"
                  />
                </div>
              </div>

              <Button
                type="submit"
                disabled={loading || !email}
                className="w-full h-10 rounded-xl font-bold text-xs cursor-pointer bg-primary hover:bg-primary/95 text-primary-foreground shadow-lg hover:shadow-primary/20 transition-all flex items-center justify-center gap-2 mt-2"
              >
                {loading && <Loader2 className="h-4 w-4 animate-spin" />}
                Send Recovery Instructions
              </Button>
            </form>
          )}
        </CardContent>

        <CardFooter className="pb-8 pt-2 flex justify-center text-xs">
          <Link 
            href="/login" 
            className="flex items-center gap-2 font-bold text-muted-foreground hover:text-primary transition-colors hover:underline"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Sign In
          </Link>
        </CardFooter>
      </Card>
    </div>
  );
}
