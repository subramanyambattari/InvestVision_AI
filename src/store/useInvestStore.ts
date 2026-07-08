import { create } from "zustand";

interface InvestState {
  // Current Analysis State
  currentAnalysis: any | null;
  isLoading: boolean;
  error: string | null;
  
  // History State
  history: any[];
  isHistoryLoading: boolean;

  // Actions
  analyzeCompany: (companyName: string, router: any) => Promise<void>;
  fetchHistory: () => Promise<void>;
  deleteAnalysis: (id: string) => Promise<void>;
  clearAnalysis: () => void;
  setCurrentAnalysis: (analysis: any) => void;
}

export const useInvestStore = create<InvestState>((set, get) => ({
  currentAnalysis: null,
  isLoading: false,
  error: null,
  
  history: [],
  isHistoryLoading: false,

  clearAnalysis: () => set({ currentAnalysis: null, error: null }),
  
  setCurrentAnalysis: (analysis) => set({ currentAnalysis: analysis }),

  deleteAnalysis: async (id: string) => {
    try {
      const response = await fetch(`/api/history/${id}`, { method: "DELETE" });
      if (response.ok) {
        // Optimistically remove from state
        set((state) => ({
          history: state.history.filter((item) => item.id !== id),
        }));
      }
    } catch (error) {
      console.error("Failed to delete analysis:", error);
    }
  },

  analyzeCompany: async (companyName: string, router: any) => {
    try {
      set({ isLoading: true, error: null, currentAnalysis: null });
      
      // Navigate to dashboard immediately to show the loading skeleton
      router.push("/dashboard");

      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ companyName }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || "Failed to analyze company");
      }

      set({ currentAnalysis: data.data, isLoading: false });
      
      // Automatically refresh history in the background after a successful save
      get().fetchHistory();

    } catch (err: any) {
      set({ 
        error: err.message || "A network error occurred. Please try again.", 
        isLoading: false 
      });
    }
  },

  fetchHistory: async () => {
    try {
      set({ isHistoryLoading: true });
      const response = await fetch("/api/history");
      const data = await response.json();
      
      if (response.ok && data.success) {
        set({ history: data.data, isHistoryLoading: false });
      } else {
        set({ isHistoryLoading: false });
      }
    } catch (error) {
      console.error("Failed to fetch history:", error);
      set({ isHistoryLoading: false });
    }
  }
}));
