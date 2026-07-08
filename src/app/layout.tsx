import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import "./globals.css";

export const metadata: Metadata = {
  title: "InvestVision Pro | AI Investment Research",
  description: "Institutional-grade AI investment research and market analysis, powered by Gemini 2.5 Flash.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark antialiased">
      <body className="min-h-screen flex flex-col bg-background text-foreground font-sans selection:bg-primary/30">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
