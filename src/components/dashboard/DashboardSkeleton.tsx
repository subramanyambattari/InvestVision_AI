import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { useInvestStore } from "@/store/useInvestStore";
import { Loader2 } from "lucide-react";

export function DashboardSkeleton() {
  const { loadingStage } = useInvestStore();

  return (
    <div className="space-y-8 w-full max-w-7xl mx-auto p-4 md:p-8 animate-in fade-in duration-500">
      
      {/* Premium AI Progress Stages Overlay Card */}
      <Card className="bg-primary/5 border-primary/20 backdrop-blur-md overflow-hidden relative">
        <div className="absolute top-0 left-0 h-1 bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 w-[70%] animate-pulse" />
        <CardContent className="py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Loader2 className="h-5 w-5 animate-spin text-primary" />
            <div>
              <p className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">AI Analysis Pipeline</p>
              <h3 className="text-lg font-medium text-foreground mt-0.5">{loadingStage || "Synthesizing market intelligence..."}</h3>
            </div>
          </div>
          <div className="flex gap-1.5">
            <span className="h-2 w-2 rounded-full bg-primary animate-ping" />
            <span className="h-2 w-2 rounded-full bg-primary/40" />
            <span className="h-2 w-2 rounded-full bg-primary/20" />
          </div>
        </CardContent>
      </Card>

      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border/40 pb-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <Skeleton className="h-10 w-64 rounded-md" />
            <Skeleton className="h-6 w-16 rounded-md" />
          </div>
          <Skeleton className="h-6 w-48 rounded-md mt-2" />
        </div>
        <Skeleton className="h-8 w-24 rounded-md" />
      </div>

      {/* Top Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => (
          <Card key={i} className="bg-background/40 backdrop-blur-sm border-border/50">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-4 w-4 rounded-full" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-8 w-20 mb-2" />
              <Skeleton className="h-3 w-32" />
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column (Wider) */}
        <div className="lg:col-span-2 space-y-8">
          <Card className="bg-background/40 backdrop-blur-sm border-border/50">
            <CardHeader>
              <Skeleton className="h-6 w-40" />
            </CardHeader>
            <CardContent className="space-y-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-[95%]" />
              <Skeleton className="h-4 w-[90%]" />
              <Skeleton className="h-4 w-[80%]" />
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[...Array(4)].map((_, i) => (
              <Card key={i} className="bg-background/40 backdrop-blur-sm border-border/50 h-[200px]">
                <CardHeader className="flex flex-row gap-2 pb-4">
                  <Skeleton className="h-8 w-8 rounded-md" />
                  <Skeleton className="h-6 w-32" />
                </CardHeader>
                <CardContent className="space-y-3">
                  <Skeleton className="h-4 w-[90%]" />
                  <Skeleton className="h-4 w-[85%]" />
                  <Skeleton className="h-4 w-[80%]" />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Right Column (Narrower) */}
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <Card key={i} className="bg-background/40 backdrop-blur-sm border-border/50 h-[180px]">
              <CardHeader className="flex flex-row gap-2 pb-4">
                <Skeleton className="h-8 w-8 rounded-md" />
                <Skeleton className="h-6 w-24" />
              </CardHeader>
              <CardContent className="space-y-3">
                <Skeleton className="h-4 w-[90%]" />
                <Skeleton className="h-4 w-[80%]" />
              </CardContent>
            </Card>
          ))}
          
          <Card className="bg-muted/30 border-primary/20 h-[150px]">
            <CardHeader>
              <Skeleton className="h-6 w-32" />
            </CardHeader>
            <CardContent className="space-y-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-[90%]" />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
