"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  Check,
  Sparkles,
  ShieldCheck,
  Loader2,
  ChevronDown,
} from "lucide-react";
import { useTranslations } from "next-intl";

interface FeatureListProps {
  isLoading: boolean;
  currentPlan: any;
  selectedPlanKey: string;
}

export default function FeatureList({
  isLoading,
  currentPlan,
  selectedPlanKey,
}: FeatureListProps) {
  const t = useTranslations("billing");

  return (
    <div className="w-full md:w-[40%] bg-[var(--surface)] flex flex-col md:h-full relative border-b md:border-b-0 md:border-r border-white/5 shrink-0">
      {isLoading || !currentPlan ? (
        <div className="flex items-center justify-center h-full">
          <Loader2 className="w-8 h-8 text-zinc-300 animate-spin" />
        </div>
      ) : (
        <>
          {/* Background Decor */}
          <div
            className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-b ${currentPlan.color} opacity-5 blur-[80px] rounded-full`}
          ></div>

          <div className="relative z-10 flex flex-col h-full">
            {/* FIXED HEADER */}
            <div className="p-6 pb-0 md:p-8 md:pb-0 shrink-0 relative z-10">
              <div className="flex items-center gap-2 mb-2 text-zinc-300 text-xs font-bold uppercase tracking-widest">
                <Sparkles size={12} className="text-yellow-500" />
                <span>{t("supported_features")}</span>
              </div>
              <h2 className="text-2xl font-bold text-white mb-6">
                {t.rich("power_up_with", {
                  name: () => (
                    <span
                      className={`text-transparent bg-clip-text bg-gradient-to-r ${currentPlan.color}`}
                    >
                      {currentPlan.name}
                    </span>
                  ),
                })}
              </h2>
            </div>

            {/* SCROLLABLE FEATURE LIST */}
            <div className="max-h-[300px] md:max-h-none md:flex-1 overflow-y-auto px-6 md:px-8 custom-scrollbar relative z-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedPlanKey}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-4 pb-4"
                >
                  {currentPlan.features.map((feature: string, idx: number) => (
                    <div key={idx} className="flex items-start gap-3 group">
                      <div
                        className={`mt-0.5 p-0.5 rounded-full bg-gradient-to-r ${currentPlan.color} shrink-0`}
                      >
                        <Check
                          size={10}
                          className="text-white"
                          strokeWidth={3}
                        />
                      </div>
                      <span className="text-sm text-zinc-300 font-medium group-hover:text-zinc-200 transition-colors">
                        {feature}
                      </span>
                    </div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* FADE & ARROW */}
            <div className="mt-auto shrink-0 relative">
              <div className="absolute -top-5 left-0 right-0 h-5 bg-gradient-to-t from-[var(--surface)] to-transparent pointer-events-none z-20" />
              <div className="absolute -top-7 left-1/2 -translate-x-1/2 z-30 pointer-events-none">
                <motion.div
                  animate={{ y: [0, 5, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                  className="flex flex-col items-center gap-1"
                >
                  <ChevronDown size={20} className="text-white" />
                </motion.div>
              </div>

              {/* SECURE PAYMENT FOOTER */}
              <div className="relative z-10 bg-[var(--surface)] px-0">
                <div className="p-4 rounded-xl bg-white/5 border border-white/5 backdrop-blur-sm">
                  <div className="flex items-center gap-3 mb-2">
                    <ShieldCheck className="text-emerald-500" size={20} />
                    <span className="text-sm font-bold text-white">
                      {t("secure_payment")}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-300 leading-relaxed">
                    {t("secure_desc")}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
