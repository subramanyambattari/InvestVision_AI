import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "InvestVision Pro | AI Investment Research",
  description: "Institutional-grade AI investment research and market analysis, powered by Gemini 2.5 Flash.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // We apply dark mode globally to mimic the premium Apple/Linear feel by default 
  // (In a real app, we'd use next-themes for toggling, but we'll force a premium dark theme for now)
  return (
    <html lang="en" className={`${inter.variable} dark antialiased`}>
      <body className="min-h-screen flex flex-col bg-background text-foreground font-sans selection:bg-primary/30">
        {children}
      </body>
    </html>
  );
}
