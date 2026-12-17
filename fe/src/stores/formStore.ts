import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

interface FormState {
  activeFeature: string;
  isProcessing: boolean;
  activeTab: "create" | "history";
  setActiveFeature: (feature: string) => void;
  setIsProcessing: (status: boolean) => void;
  setActiveTab: (tab: "create" | "history") => void;
}

export const useFormStore = create<FormState>()(
  persist(
    (set) => ({
      activeFeature: "text2vid",
      isProcessing: false,
      activeTab: "create",
      setActiveFeature: (feature) => set({ activeFeature: feature }),
      setIsProcessing: (status) => set({ isProcessing: status }),
      setActiveTab: (tab) => set({ activeTab: tab }),
    }),
    {
      name: "form-storage",
      storage: createJSONStorage(() => localStorage),
      // Chỉ lưu activeFeature và activeTab vào localStorage, KHÔNG lưu isProcessing
      partialize: (state) => ({
        activeFeature: state.activeFeature,
        activeTab: state.activeTab,
      }),
      skipHydration: false,
    }
  )
);
