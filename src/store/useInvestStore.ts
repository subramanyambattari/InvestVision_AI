import { create } from "zustand";

interface UserProfile {
  name: string;
  email: string;
  role: string;
}

interface InvestState {
  // Current Analysis State
  currentAnalysis: any | null;
  isLoading: boolean;
  loadingStage: string | null;
  error: string | null;
  
  // History State
  history: any[];
  isHistoryLoading: boolean;

  // User Profile State
  userProfile: UserProfile;

  // Actions
  analyzeCompany: (companyName: string, router: any) => Promise<void>;
  fetchHistory: () => Promise<void>;
  deleteAnalysis: (id: string) => Promise<void>;
  clearAnalysis: () => void;
  setCurrentAnalysis: (analysis: any) => void;
  updateUserProfile: (profile: UserProfile) => void;
}

export const useInvestStore = create<InvestState>((set, get) => ({
  currentAnalysis: null,
  isLoading: false,
  loadingStage: null,
  error: null,
  
  history: [],
  isHistoryLoading: false,

  userProfile: {
    name: "Subramanyam Battari",
    email: "subramanyam@example.com",
    role: "Lead Investment Analyst"
  },

  updateUserProfile: (profile) => set({ userProfile: profile }),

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
    let stageInterval: any;
    try {
      set({ isLoading: true, loadingStage: "Searching latest market news...", error: null, currentAnalysis: null });
      
      // Navigate to dashboard immediately to show the loading skeleton/stages
      router.push("/dashboard");

      const stages = [
        "Analyzing financials & balance sheets...",
        "Synthesizing key insights with Gemini 2.5...",
        "Evaluating SWOT elements...",
        "Finalizing investment recommendation...",
        "Saving report to secure ledger..."
      ];
      
      let stageIdx = 0;
      stageInterval = setInterval(() => {
        if (stageIdx < stages.length) {
          set({ loadingStage: stages[stageIdx] });
          stageIdx++;
        }
      }, 3500); // Transition stages every 3.5s

      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ companyName }),
      });

      clearInterval(stageInterval);

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || "Failed to analyze company");
      }

      set({ currentAnalysis: data.data, isLoading: false, loadingStage: null });
      
      // Automatically refresh history in the background after a successful save
      get().fetchHistory();

    } catch (err: any) {
      if (stageInterval) clearInterval(stageInterval);
      set({ 
        error: err.message || "A network error occurred. Please try again.", 
        isLoading: false,
        loadingStage: null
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
