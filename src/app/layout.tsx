import type { Metadata } from "next";
import { AppLayout } from "@/components/layout/AppLayout";
import { SessionProviderWrapper } from "@/components/layout/SessionProviderWrapper";
import Script from "next/script";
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
    <html lang="en" className="dark antialiased" suppressHydrationWarning>
      <head>
        <Script
          id="theme-loader"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  const storage = localStorage.getItem('invest-storage');
                  if (storage) {
                    const parsed = JSON.parse(storage);
                    const theme = parsed?.state?.preferences?.theme;
                    if (theme === 'light') {
                      document.documentElement.classList.remove('dark');
                      document.documentElement.classList.add('light');
                    } else if (theme === 'glassmorphic') {
                      document.documentElement.classList.add('dark', 'glassmorphic');
                    } else {
                      document.documentElement.classList.add('dark');
                    }
                  }
                } catch (e) {}
              })();
            `
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-background text-foreground font-sans selection:bg-primary/30">
        <SessionProviderWrapper>
          <AppLayout>{children}</AppLayout>
        </SessionProviderWrapper>
      </body>
    </html>
  );
}
