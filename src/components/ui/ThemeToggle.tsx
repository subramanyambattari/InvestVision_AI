"use client";

import React, { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Read actual class from <html> element
    const isDark = document.documentElement.classList.contains("dark");
    setTheme(isDark ? "dark" : "light");
  }, []);

  if (!mounted) return null;

  const toggleTheme = () => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.remove("dark");
      root.classList.add("light");
      setTheme("light");
      // Persist to localStorage so layout script picks it up on refresh
      try {
        const storage = localStorage.getItem("invest-storage");
        const parsed = storage ? JSON.parse(storage) : {};
        if (!parsed.state) parsed.state = {};
        if (!parsed.state.preferences) parsed.state.preferences = {};
        parsed.state.preferences.theme = "light";
        localStorage.setItem("invest-storage", JSON.stringify(parsed));
      } catch {}
    } else {
      root.classList.remove("light");
      root.classList.add("dark");
      setTheme("dark");
      try {
        const storage = localStorage.getItem("invest-storage");
        const parsed = storage ? JSON.parse(storage) : {};
        if (!parsed.state) parsed.state = {};
        if (!parsed.state.preferences) parsed.state.preferences = {};
        parsed.state.preferences.theme = "dark";
        localStorage.setItem("invest-storage", JSON.stringify(parsed));
      } catch {}
    }
  };

  return (
    <Button
      type="button"
      variant="outline"
      size="icon"
      onClick={toggleTheme}
      className="fixed top-4 right-4 z-50 h-9 w-9 rounded-xl border-border/50 bg-background/60 backdrop-blur-md hover:bg-muted/40 cursor-pointer flex items-center justify-center text-muted-foreground hover:text-foreground shadow-md transition-all"
      title={theme === "light" ? "Switch to Dark Mode" : "Switch to Light Mode"}
    >
      {theme === "light" ? (
        <Moon className="h-[1.1rem] w-[1.1rem]" />
      ) : (
        <Sun className="h-[1.1rem] w-[1.1rem]" />
      )}
    </Button>
  );
}
