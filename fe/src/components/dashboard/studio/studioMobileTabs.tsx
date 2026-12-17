"use client";

import { useFormStore } from "@/stores/formStore";
import { Wand2, History as HistoryIcon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslations } from "next-intl";
import { useEffect } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";

export default function StudioMobileTabs() {
  const t = useTranslations("common");
  const setActiveTab = useFormStore((state) => state.setActiveTab);
  const setIsProcessing = useFormStore((state) => state.setIsProcessing);
  const activeTab = useFormStore((state) => state.activeTab);
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const tabParam = searchParams.get("tab");
    const processingParam = searchParams.get("processing");

    if (tabParam === "history") setActiveTab("history");
    if (processingParam === "true") setIsProcessing(true);

    if (tabParam || processingParam) {
      router.replace(pathname, { scroll: false });
    }
  }, [searchParams, pathname, router, setActiveTab, setIsProcessing]);

  return (
    <div className="lg:hidden flex items-center p-1 bg-zinc-900/50 border border-white/10 rounded-2xl mb-4 relative z-10">
      <button
        onClick={() => setActiveTab("create")}
        className="relative flex-1 flex items-center justify-center py-2.5 rounded-xl text-sm font-bold transition-all duration-300"
      >
        <span
          className={`relative z-10 flex items-center gap-2 transition-colors duration-300 ${
            activeTab === "create" ? "text-black" : "text-zinc-300"
          }`}
        >
          <Wand2 size={16} />
          <span>{t("create")}</span>
        </span>

        <AnimatePresence>
          {activeTab === "create" && (
            <motion.div
              layoutId="activeTabBackground"
              className="absolute inset-0 bg-white rounded-xl shadow-lg z-0"
              transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
            />
          )}
        </AnimatePresence>
      </button>

      <button
        onClick={() => setActiveTab("history")}
        className="relative flex-1 flex items-center justify-center py-2.5 rounded-xl text-sm font-bold transition-all duration-300"
      >
        <span
          className={`relative z-10 flex items-center gap-2 transition-colors duration-300 ${
            activeTab === "history" ? "text-black" : "text-zinc-300"
          }`}
        >
          <HistoryIcon size={16} />
          <span>{t("history")}</span>
        </span>
        <AnimatePresence>
          {activeTab === "history" && (
            <motion.div
              layoutId="activeTabBackground"
              className="absolute inset-0 bg-white rounded-xl shadow-lg"
              transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
            />
          )}
        </AnimatePresence>
      </button>
    </div>
  );
}
