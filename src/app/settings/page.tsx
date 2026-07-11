"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useInvestStore } from "@/store/useInvestStore";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Settings, 
  User, 
  Check, 
  Bell, 
  Palette,
  LogOut,
  Loader2
} from "lucide-react";

import { ConfirmDialog } from "@/components/ui/confirm-dialog";

export default function SettingsPage() {
  const router = useRouter();
  const { userProfile, updateUserProfile, preferences, updatePreferences, logout } = useInvestStore();
  
  const [mounted, setMounted] = useState(false);
  const [profile, setProfile] = useState(userProfile);

  // Theme & Preferences State
  const [theme, setTheme] = useState("dark");
  const [glassmorphism, setGlassmorphism] = useState(true);

  // Alerts State
  const [scoreAlertThreshold, setScoreAlertThreshold] = useState(70);
  const [riskSensitivity, setRiskSensitivity] = useState("High");

  const [saved, setSaved] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  // Load preferences from store safely on client mount
  useEffect(() => {
    setMounted(true);
    setProfile(userProfile);
    setTheme(preferences.theme);
    setGlassmorphism(preferences.glassmorphism);
    setScoreAlertThreshold(preferences.scoreAlertThreshold);
    setRiskSensitivity(preferences.riskSensitivity);
  }, [userProfile, preferences]);

  if (!mounted) {
    return (
      <div className="flex justify-center items-center py-20">
        <Loader2 className="h-8 w-8 text-primary animate-spin" />
      </div>
    );
  }

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserProfile(profile);
    updatePreferences({
      theme,
      glassmorphism,
      scoreAlertThreshold,
      riskSensitivity
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleLogOut = () => {
    setShowLogoutConfirm(true);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border/30 pb-5">
        <div>
          <h1 className="text-2xl font-black tracking-tight flex items-center gap-2">
            <Settings className="h-6 w-6 text-primary" /> System Settings
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Configure analyst credentials, adjust UI dashboard theme variables, and manage risk alert tolerances.
          </p>
        </div>

        <Button 
          type="button" 
          variant="outline" 
          onClick={handleLogOut}
          className="text-xs h-9 px-4 rounded-xl text-red-500 border-red-500/20 hover:bg-red-500/10 flex items-center gap-2 cursor-pointer transition-colors"
        >
          <LogOut className="h-4 w-4" /> Log Out
        </Button>
      </div>

      <form onSubmit={handleSave} className="space-y-6 max-w-3xl">
        {/* Profile Settings Card */}
        <Card className="bg-background/40 backdrop-blur-sm border-border/50 shadow-sm">
          <CardHeader>
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <User className="h-4.5 w-4.5 text-primary" /> Profile Settings
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-xs">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="font-semibold text-muted-foreground">Analyst Name</label>
                <Input 
                  value={profile.name} 
                  onChange={(e) => setProfile({...profile, name: e.target.value})}
                  className="text-xs h-9 rounded-xl border-border/50 bg-muted/20"
                />
              </div>
              <div className="space-y-1.5">
                <label className="font-semibold text-muted-foreground">Authorized Email</label>
                <Input 
                  type="email" 
                  value={profile.email} 
                  onChange={(e) => setProfile({...profile, email: e.target.value})}
                  className="text-xs h-9 rounded-xl border-border/50 bg-muted/20"
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="font-semibold text-muted-foreground">Corporate Role</label>
              <Input 
                value={profile.role} 
                onChange={(e) => setProfile({...profile, role: e.target.value})}
                className="text-xs h-9 rounded-xl border-border/50 bg-muted/20"
              />
            </div>
          </CardContent>
        </Card>

        {/* Theme & Display Settings Card */}
        <Card className="bg-background/40 backdrop-blur-sm border-border/50 shadow-sm">
          <CardHeader>
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <Palette className="h-4.5 w-4.5 text-primary" /> Theme & Interface Options
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-xs">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="font-semibold text-muted-foreground block">Active Theme</label>
                <div className="flex gap-2">
                  {["dark", "glassmorphic", "light"].map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTheme(t)}
                      className={`flex-1 py-1.5 rounded-lg border text-[10px] uppercase font-bold transition-all cursor-pointer ${
                        theme === t 
                          ? "border-primary bg-primary/10 text-primary" 
                          : "border-border/50 bg-muted/20 text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="font-semibold text-muted-foreground block">Interface Options</label>
                <div className="flex items-center justify-between border border-border/40 p-2.5 rounded-xl bg-muted/10">
                  <div className="flex flex-col">
                    <span className="font-bold">Glassmorphic Blur</span>
                    <span className="text-[9px] text-muted-foreground/80">Activate frosted-glass borders</span>
                  </div>
                  <input 
                    type="checkbox" 
                    checked={glassmorphism}
                    onChange={(e) => setGlassmorphism(e.target.checked)}
                    className="w-4 h-4 accent-primary cursor-pointer"
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Alerts Preferences Card */}
        <Card className="bg-background/40 backdrop-blur-sm border-border/50 shadow-sm">
          <CardHeader>
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <Bell className="h-4.5 w-4.5 text-primary" /> Alert Preferences
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-xs">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="font-semibold text-muted-foreground">Alert Score Threshold</label>
                  <span className="font-mono font-bold text-primary">{scoreAlertThreshold} / 100</span>
                </div>
                <input 
                  type="range" 
                  min="10" 
                  max="100" 
                  value={scoreAlertThreshold}
                  onChange={(e) => setScoreAlertThreshold(parseInt(e.target.value))}
                  className="w-full accent-primary cursor-pointer"
                />
              </div>

              <div className="space-y-2">
                <label className="font-semibold text-muted-foreground block">Risk Tolerance Alert Level</label>
                <div className="flex gap-2">
                  {["Low", "Medium", "High"].map((level) => (
                    <button
                      key={level}
                      type="button"
                      onClick={() => {
                        setRiskSensitivity(level);
                        if (level === "Low") setScoreAlertThreshold(40);
                        if (level === "Medium") setScoreAlertThreshold(70);
                        if (level === "High") setScoreAlertThreshold(85);
                      }}
                      className={`flex-1 py-1.5 rounded-lg border text-[10px] font-bold transition-all cursor-pointer ${
                        riskSensitivity === level 
                          ? "border-primary bg-primary/10 text-primary" 
                          : "border-border/50 bg-muted/20 text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Panel */}
        <div className="flex justify-end items-center gap-4">
          {saved && (
            <span className="text-xs text-green-500 font-semibold flex items-center gap-1">
              <Check className="h-4 w-4" /> System Settings Saved Successfully!
            </span>
          )}
          <Button type="submit" className="text-xs h-9 px-6 rounded-xl cursor-pointer">
            Save Changes
          </Button>
        </div>
      </form>

      {/* Logout Confirmation Modal */}
      <ConfirmDialog
        isOpen={showLogoutConfirm}
        onClose={() => setShowLogoutConfirm(false)}
        onConfirm={() => logout(router)}
        title="Log Out of InvestVision Pro?"
        description="You will be securely logged out and your current session workspace parameters will clear."
        confirmText="Log Out"
        cancelText="Cancel"
        isDestructive={true}
      />
    </div>
  );
}
