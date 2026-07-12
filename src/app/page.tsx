"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { Navbar } from "@/components/layout/Navbar";
import { HeroSection } from "@/components/features/HeroSection";
import { CtaSection } from "@/components/features/CtaSection";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  const router = useRouter();
  const { data: session, status } = useSession();

  // If the user is already authenticated, send them straight to the dashboard
  useEffect(() => {
    if (status === "authenticated") {
      router.replace("/dashboard");
    }
  }, [status, router]);

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground font-sans selection:bg-primary/30">
      <Navbar />
      <main className="flex-1 w-full flex flex-col items-center">
        <HeroSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}
