"use client";

import { motion } from "framer-motion";
import {
  ChevronLeft,
  Database,
  CheckCircle2,
  CreditCard,
  ArrowRight,
  Loader2,
} from "lucide-react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useState } from "react";

interface CreditsViewProps {
  user: any;
  packs: any[];
  isLoadingPacks: boolean;
  selectedPackIdx: number;
  setSelectedPackIdx: (idx: number) => void;
  canPurchase: boolean;
  isPro: boolean;
  onBack: () => void;
  onClose: () => void;
  onSwitchToPlans: () => void;
  getInitials: (user: any) => string;
  onCheckout: (pack: any) => void;
}

const DODO_CREDIT_PACKS = [
  {
    id: 1,
    coins: 500,
    price: 50.0,
    dodoProductId: "pdt_0Nb0PR1eFvQ8jLU12NTxf",
  },
  {
    id: 2,
    coins: 1000,
    price: 100.0,
    dodoProductId: "pdt_0Nb0PdYDweQoQ4h2lok1y",
  },
  {
    id: 3,
    coins: 2000,
    price: 200.0,
    dodoProductId: "pdt_0Nb0PjnIECM2uwpHACr12",
  },
  {
    id: 4,
    coins: 3000,
    price: 300.0,
    dodoProductId: "pdt_0Nb0Po0GrkEPpi1LOv6f5",
  },
  {
    id: 5,
    coins: 5000,
    price: 500.0,
    dodoProductId: "pdt_0Nb0PskWlDPnI9gZHQkxh",
  },
  {
    id: 6,
    coins: 10000,
    price: 1000.0,
    dodoProductId: "pdt_0Nb0Py4ubjZ0g2XCDKts9",
  },
  {
    id: 7,
    coins: 20000,
    price: 2000.0,
    dodoProductId: "pdt_0Nb0Q3k90srf0cjRw1Upa",
  },
  {
    id: 8,
    coins: 30000,
    price: 3000.0,
    dodoProductId: "pdt_0Nb0QB5I920qWVFwdiUtp",
  },
  {
    id: 9,
    coins: 50000,
    price: 5000.0,
    dodoProductId: "pdt_0Nb0QFl0yd9Yd4fXQROJH",
  },
];

export default function CreditsView({
  user,
  selectedPackIdx,
  setSelectedPackIdx,
  isPro,
  onBack,
  onClose,
  getInitials,
  onCheckout,
}: CreditsViewProps) {
  const t = useTranslations("billing");
  const [isProcessing, setIsProcessing] = useState(false);

  const packs = DODO_CREDIT_PACKS;

  const handleConfirmClick = async () => {
    if (isProcessing || !packs[selectedPackIdx]) return;

    setIsProcessing(true);
    try {
      await onCheckout(packs[selectedPackIdx]);
    } catch (error) {
      console.error("Checkout error:", error);
      setIsProcessing(false);
    }
  };

  return (
    <motion.div
      key="credits"
      className="flex flex-col w-full h-full bg-[var(--surface)] relative overflow-y-auto custom-scrollbar"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
    >
      <div className="shrink-0 px-6 p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        {!isPro ? (
          <button
            onClick={onBack}
            className="flex items-center cursor-pointer md:mt-4 gap-2 text-sm font-bold text-zinc-400 hover:text-white transition-colors self-start"
          >
            <ChevronLeft size={16} /> {t("back_to_plans")}
          </button>
        ) : (
          <button
            onClick={onClose}
            className="flex items-center cursor-pointer md:mt-4 gap-2 text-sm font-bold text-zinc-400 hover:text-white transition-colors self-start"
          >
            <ChevronLeft size={16} /> {t("close")}
          </button>
        )}

        {/* User Profile Card */}
        <div className="flex items-center gap-3 bg-zinc-900/50 md:bg-white/5 border border-white/5 md:border-white/10 p-3 md:py-2 md:px-4 rounded-2xl md:rounded-full backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <div className="relative shrink-0">
              <div className="w-8 h-8 rounded-full overflow-hidden border border-white/10 flex items-center justify-center bg-zinc-800 text-white">
                {user?.avatar ? (
                  <img
                    src={user.avatar}
                    alt="Avatar"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-[11px] font-black">
                    {getInitials(user)}
                  </span>
                )}
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-sm font-bold text-white">
                {user?.firstName || "User"}
              </div>
              <div className="w-px h-4 bg-white/10" />
              <div className="flex items-center gap-1.5">
                <Database size={12} className="text-yellow-400" />
                <span className="text-xs font-bold text-zinc-400 uppercase">
                  {t("credits_label")}
                </span>
                <span className="text-sm font-black text-white">
                  {user?.credits?.toLocaleString() || 0}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* PACKS GRID */}
      <div className="flex-1 px-6 py-2">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {packs.map((pack, idx) => {
            const isSelected = selectedPackIdx === idx;
            return (
              <div
                key={pack.dodoProductId}
                onClick={() => setSelectedPackIdx(idx)}
                className={`group relative p-5 rounded-2xl border-2 cursor-pointer transition-all duration-300 flex flex-col justify-between min-h-[150px] ${
                  isSelected
                    ? "bg-zinc-800/80 border-cyan-500 shadow-lg shadow-cyan-500/10"
                    : "bg-[#151518] border-white/5 hover:border-white/10"
                }`}
              >
                <div className="absolute top-4 left-4">
                  <div
                    className={`w-5 h-5 rounded-full border flex items-center justify-center ${isSelected ? "bg-cyan-500 border-cyan-500" : "border-zinc-600"}`}
                  >
                    {isSelected && (
                      <CheckCircle2 size={12} className="text-white" />
                    )}
                  </div>
                </div>

                <div className="mt-6 text-center">
                  <div className="text-3xl font-black text-white tracking-tighter">
                    {pack.coins.toLocaleString()}
                  </div>
                  <div
                    className={`text-[10px] font-bold uppercase tracking-widest ${isSelected ? "text-cyan-400" : "text-zinc-500"}`}
                  >
                    Credits
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between">
                  <span className="text-lg font-bold text-white">
                    ${pack.price.toLocaleString()}
                  </span>
                  <CreditCard
                    size={16}
                    className={isSelected ? "text-cyan-400" : "text-zinc-700"}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-6 text-center mb-6 md:mb-0">
          <p className="text-xs text-zinc-400 leading-relaxed">
            {t.rich("terms_agreement", {
              terms: (chunks) => (
                <Link
                  href="/terms-of-service"
                  className="text-red-400 hover:text-red-300 transition-colors underline underline-offset-4"
                >
                  {t("terms_of_service")}
                </Link>
              ),
              privacy: (chunks) => (
                <Link
                  href="/privacy-policy"
                  className="text-red-400 hover:text-red-300 transition-colors underline underline-offset-4"
                >
                  {t("privacy_policy")}
                </Link>
              ),
            })}
            <br />
            <span className="text-zinc-500 mt-1 inline-block">
              {t("credits_tip")}
            </span>
          </p>
        </div>
      </div>

      {/* FOOTER ACTION */}
      <div className="p-5 border-t border-white/5 bg-zinc-950/80 backdrop-blur-md sticky bottom-0">
        <div className="flex flex-col md:flex-row items-center gap-4 justify-between max-w-5xl mx-auto">
          <div className="hidden md:block">
            <p className="text-xs text-zinc-500 uppercase font-bold">
              {t("total_payment")}
            </p>
            <p className="text-2xl font-black text-white">
              ${packs[selectedPackIdx]?.price.toLocaleString()}
            </p>
          </div>
          <button
            onClick={handleConfirmClick}
            disabled={isProcessing}
            className={`group cursor-pointer w-full md:w-auto md:min-w-[240px] py-4 px-8 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-bold text-sm hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 shadow-xl shadow-cyan-500/20 ${isProcessing ? "opacity-70 cursor-not-allowed" : ""}`}
          >
            {isProcessing ? (
              <>
                <Loader2 className="animate-spin" size={18} />
                <span className="relative z-10 uppercase tracking-widest">
                  {t("processing") || "Processing..."}
                </span>
              </>
            ) : (
              <>
                <span className="relative z-10 uppercase tracking-widest">
                  {t("confirm_purchase")} - $
                  {packs[selectedPackIdx]?.price.toLocaleString()}
                </span>
                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </>
            )}
          </button>
        </div>
      </div>
    </motion.div>
  );
}
