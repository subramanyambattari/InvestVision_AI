"use client";

import React, { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Settings, 
  User, 
  Key, 
  Bell, 
  Shield, 
  Check, 
  Globe 
} from "lucide-react";

export default function SettingsPage() {
  const [profile, setProfile] = useState({
    name: "Subramanyam Battari",
    email: "subramanyam@example.com",
    role: "Lead Investment Analyst"
  });

  const [keys, setKeys] = useState({
    finnhub: "d971ud9r01qr77dmcmh0d971ud9r...",
    logodev: "pk_eEa_utBWR12LHAI2HDW7kw"
  });

  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border/30 pb-5">
        <div>
          <h1 className="text-2xl font-black tracking-tight flex items-center gap-2">
            <Settings className="h-6 w-6 text-primary" /> System Settings
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Configure analyst credentials, register API access keys, and adjust alert tolerances.
          </p>
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-6 max-w-3xl">
        {/* Profile Card */}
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

        {/* API Credentials Card */}
        <Card className="bg-background/40 backdrop-blur-sm border-border/50 shadow-sm">
          <CardHeader>
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <Key className="h-4.5 w-4.5 text-primary" /> API Keys Configuration
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-xs">
            <div className="space-y-1.5">
              <label className="font-semibold text-muted-foreground">Finnhub API Key</label>
              <Input 
                type="password" 
                value={keys.finnhub} 
                onChange={(e) => setKeys({...keys, finnhub: e.target.value})}
                className="text-xs h-9 rounded-xl border-border/50 bg-muted/20"
              />
            </div>
            <div className="space-y-1.5">
              <label className="font-semibold text-muted-foreground">Logo.dev Publishable Key</label>
              <Input 
                type="password" 
                value={keys.logodev} 
                onChange={(e) => setKeys({...keys, logodev: e.target.value})}
                className="text-xs h-9 rounded-xl border-border/50 bg-muted/20"
              />
            </div>
          </CardContent>
        </Card>

        {/* Action Panel */}
        <div className="flex justify-end items-center gap-4">
          {saved && (
            <span className="text-xs text-green-500 font-semibold flex items-center gap-1">
              <Check className="h-4 w-4" /> Credentials Saved Successfully!
            </span>
          )}
          <Button type="submit" className="text-xs h-9 px-6 rounded-xl cursor-pointer">
            Save Changes
          </Button>
        </div>
      </form>
    </div>
  );
}
