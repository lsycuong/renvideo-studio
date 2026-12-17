"use client";

import { motion } from "framer-motion";
import { Check, ArrowRight, Loader2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

interface PlansViewProps {
  isLoading: boolean;
  plans: any[];
  isLite: boolean;
  selectedPlanKey: string;
  setSelectedPlanKey: (key: string) => void;
  billingCycle: "monthly" | "annual";
  setBillingCycle: (cycle: "monthly" | "annual") => void;
  currentPlan: any;
  currentDiscount: number;
  formatCurrency: (amount: number | string) => string;
  calculateDiscount: (monthly: any, annual: any) => number;
  onSwitchToCredits: () => void;
  onCheckout: (plan: any) => void;
}

/**
 * Mapping Product IDs từ Dodo Dashboard
 */
const DODO_PRODUCT_MAPPING: Record<string, Record<string, string>> = {
  lite: {
    monthly: "pdt_0Nb0FZy4qmGV6p4Lo2r0Q",
    annual: "pdt_0Nb0FVCgjrFEEwKJImz0j",
  },
  pro: {
    monthly: "pdt_0Na3K9dsYSMrYXyXTTNJi",
    annual: "pdt_0Nb0FPg8CFyXRGtAX4DLx",
  },
};

export default function PlansView({
  isLoading,
  plans,
  isLite,
  selectedPlanKey,
  setSelectedPlanKey,
  billingCycle,
  setBillingCycle,
  currentPlan,
  currentDiscount,
  formatCurrency,
  calculateDiscount,
  onSwitchToCredits,
  onCheckout,
}: PlansViewProps) {
  const t = useTranslations("billing");
  const [isProcessing, setIsProcessing] = useState(false);

  const handleUpgradeClick = async () => {
    if (!currentPlan || isProcessing) return;

    const dodoProductId = DODO_PRODUCT_MAPPING[currentPlan.key]?.[billingCycle];

    if (!dodoProductId) {
      alert("Product ID configuration is missing for this plan.");
      return;
    }

    setIsProcessing(true);

    try {
      await onCheckout({
        ...currentPlan,
        dodoProductId: dodoProductId,
      });
    } catch (error) {
      console.error("Checkout process failed:", error);
      setIsProcessing(false);
    }
  };

  return (
    <div className="w-full md:w-[60%] bg-[var(--background)] p-6 md:p-8 h-auto md:h-full md:overflow-y-auto custom-scrollbar flex flex-col md:justify-center">
      <div className="w-full">
        <div className="text-center mb-2">
          <h3 className="text-2xl font-bold text-white mb-5">
            {t("upgrade_title")}
          </h3>
        </div>

        {/* Nút chuyển sang nạp Credit */}
        <div className="text-center mb-5 flex flex-col items-center gap-3">
          <p className="text-sm text-zinc-300 font-medium">
            {t("plan_question")}
          </p>
          <button
            onClick={onSwitchToCredits}
            className="group flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500 hover:text-white transition-all duration-300 cursor-pointer shadow-sm shadow-red-500/5"
          >
            <span className="text-[11px] font-black uppercase tracking-wider">
              {t("buy_more_credits")}
            </span>
            <ArrowRight
              size={14}
              className="group-hover:translate-x-1 transition-transform"
            />
          </button>
        </div>

        {/* Chuyển đổi Tháng / Năm */}
        <div className="flex justify-center mb-5">
          <div className="relative flex items-center bg-zinc-900/50 p-1 rounded-2xl border border-white/[0.08] backdrop-blur-xl">
            <div className="absolute inset-1 w-[calc(100%-8px)] h-[calc(100%-8px)] pointer-events-none">
              <motion.div
                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                animate={{ x: billingCycle === "monthly" ? "0%" : "100%" }}
                className="h-full w-1/2 bg-gradient-to-b from-zinc-700 to-zinc-800 rounded-xl shadow-lg border border-white/10"
              />
            </div>
            <button
              onClick={() => setBillingCycle("monthly")}
              className={`cursor-pointer relative z-10 flex-1 px-8 py-2.5 text-sm font-semibold transition-colors duration-300 whitespace-nowrap min-w-[140px] ${
                billingCycle === "monthly"
                  ? "text-white"
                  : "text-zinc-300 hover:text-zinc-300"
              }`}
            >
              {t("monthly")}
            </button>
            <button
              onClick={() => setBillingCycle("annual")}
              className={`cursor-pointer relative z-10 flex-1 px-8 py-2.5 text-sm font-semibold transition-colors duration-300 whitespace-nowrap min-w-[140px] flex items-center justify-center gap-2 ${
                billingCycle === "annual"
                  ? "text-white"
                  : "text-zinc-300 hover:text-zinc-300"
              }`}
            >
              <span>{t("yearly")}</span>
              {currentDiscount > 0 && (
                <div className="flex items-center bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-1.5 py-0.5 rounded-md text-[10px] font-bold">
                  -{currentDiscount}%
                </div>
              )}
            </button>
          </div>
        </div>

        {/* Danh sách các gói */}
        <div className="space-y-4 flex-1">
          {isLoading ? (
            <div className="space-y-4">
              {[1, 2].map((i) => (
                <div
                  key={i}
                  className="h-24 bg-zinc-900/50 rounded-2xl animate-pulse border border-white/5"
                />
              ))}
            </div>
          ) : (
            plans
              .filter((plan) => (isLite ? plan.key === "pro" : true))
              .map((plan) => {
                const isSelected = selectedPlanKey === plan.key;
                const planDiscount = calculateDiscount(
                  plan.price_monthly,
                  plan.price_annual,
                );

                return (
                  <div
                    key={plan.id}
                    onClick={() => setSelectedPlanKey(plan.key)}
                    className={`group relative p-5 rounded-2xl border-2 cursor-pointer transition-all duration-300 flex items-center justify-between ${
                      isSelected
                        ? `bg-zinc-900/50 ${plan.borderColor} ${plan.shadow}`
                        : "bg-transparent border-white/10 hover:border-white/20 hover:bg-white/5"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                          isSelected
                            ? `border-transparent bg-gradient-to-r ${plan.color}`
                            : "border-zinc-600"
                        }`}
                      >
                        {isSelected && (
                          <Check
                            size={14}
                            className="text-white"
                            strokeWidth={3}
                          />
                        )}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-bold text-white text-lg">
                            {plan.name}
                          </h4>
                          {plan.key === "pro" && (
                            <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
                              {t("popular")}
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-zinc-400">{plan.tagline}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xl font-bold text-white">
                        {formatCurrency(
                          billingCycle === "annual"
                            ? plan.price_annual
                            : plan.price_monthly,
                        )}
                      </div>
                      <div className="text-xs text-zinc-300">
                        {t("per_month")}
                      </div>
                    </div>
                    {billingCycle === "annual" && planDiscount > 0 && (
                      <div className="absolute -top-3 -right-3 rotate-12 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-lg shadow-lg border border-red-400/20">
                        {t("off_label", { percent: planDiscount })}
                      </div>
                    )}
                  </div>
                );
              })
          )}
        </div>

        {/* Nút bấm Upgrade chính */}
        <div className="mt-6 pt-6 border-t border-white/10 space-y-4">
          <button
            onClick={handleUpgradeClick}
            disabled={isLoading || isProcessing}
            className={`w-full cursor-pointer py-4 rounded-xl font-bold text-lg text-white shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-3 bg-gradient-to-r ${
              currentPlan?.color || "from-gray-500 to-zinc-500"
            } ${isLoading || isProcessing ? "opacity-70 cursor-not-allowed" : ""}`}
          >
            {isProcessing ? (
              <>
                <Loader2 className="animate-spin" size={20} />
                {/* Fallback text nếu key dịch bị thiếu */}
                <span>
                  {t("processing") === "processing"
                    ? "Processing..."
                    : t("processing")}
                </span>
              </>
            ) : isLoading ? (
              t("loading")
            ) : (
              t("upgrade_to_plan", { name: currentPlan?.name })
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
