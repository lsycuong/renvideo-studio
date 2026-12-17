"use client";

import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { publicFetch } from "@/services/authFetch";
import { useAuthStore } from "@/stores/authStore";
import FeatureList from "./featureList";
import PlansView from "./plansView";
import CreditsView from "./creditsView";
import { createCheckoutSession } from "@/services/paymentService";

interface Plan {
  id: number;
  key: string;
  name: string;
  tagline: string;
  price_monthly: string;
  price_annual: string;
  features: string[];
  monthly_credits: number;
  color?: string;
  shadow?: string;
  borderColor?: string;
  badge?: string | null;
}

const PLAN_UI_CONFIG: Record<string, any> = {
  pro: {
    color: "from-purple-500 to-pink-500",
    shadow: "shadow-purple-500/20",
    borderColor: "border-purple-500",
  },
  lite: {
    color: "from-cyan-500 to-blue-500",
    shadow: "shadow-cyan-500/20",
    borderColor: "border-cyan-500",
  },
  free: {
    color: "from-gray-500 to-zinc-500",
    shadow: "shadow-zinc-500/20",
    borderColor: "border-zinc-500",
  },
};

export default function SubscriptionModal({ isOpen, onClose }: any) {
  const user = useAuthStore((state) => state.user);
  const [view, setView] = useState<"plans" | "credits">("plans");
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">(
    "annual",
  );
  const [plans, setPlans] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedPlanKey, setSelectedPlanKey] = useState<string>("pro");
  const [selectedPackIdx, setSelectedPackIdx] = useState<number>(0);

  const canPurchase = ["pro", "lite"].includes(user?.tier || "");
  const isLite = user?.tier === "lite";
  const isPro = user?.tier === "pro";

  useEffect(() => {
    if (isOpen && plans.length === 0) {
      const fetchPlans = async () => {
        try {
          setIsLoading(true);
          const res = await publicFetch("/plans");
          if (res.ok) {
            const data = await res.json();
            const paidPlans = data.filter((p: Plan) => p.key !== "free");

            const enrichedPlans = paidPlans.map((p: Plan) => ({
              ...p,
              ...(PLAN_UI_CONFIG[p.key] || PLAN_UI_CONFIG["lite"]),
            }));

            setPlans(enrichedPlans);
            if (enrichedPlans.find((p: Plan) => p.key === "pro")) {
              setSelectedPlanKey("pro");
            }
          }
        } catch (error) {
          console.error("Failed to fetch plans:", error);
        } finally {
          setIsLoading(false);
        }
      };
      fetchPlans();
    }
  }, [isOpen]);

  const handleCheckout = async (productId: string) => {
    if (!user) return;

    try {
      const response = await createCheckoutSession(
        productId,
        user.email,
        user.id.toString(),
      );

      if (response.success && response.data?.checkout_url) {
        window.location.href = response.data.checkout_url;
      } else {
        throw new Error("Mã phản hồi không hợp lệ từ Server");
      }
    } catch (error: any) {
      console.error("PayPal Checkout Error:", error);
      alert("Thất bại khi khởi tạo thanh toán: " + error.message);
    }
  };

  const formatCurrency = (amount: number | string) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
      maximumFractionDigits: 0,
    }).format(Number(amount));
  };

  const calculateDiscount = (monthlyPrice: any, annualPrice: any) => {
    const monthly = Number(monthlyPrice);
    const annual = Number(annualPrice);
    if (!monthly || !annual || monthly <= annual) return 0;
    return Math.round(((monthly - annual) / monthly) * 100);
  };

  const currentPlan = useMemo(
    () => plans.find((p) => p.key === selectedPlanKey) || plans[0],
    [selectedPlanKey, plans],
  );

  const currentDiscount = useMemo(() => {
    if (!currentPlan) return 0;
    return calculateDiscount(
      currentPlan.price_monthly,
      currentPlan.price_annual,
    );
  }, [currentPlan]);

  const getInitials = (user: any) => {
    if (user?.firstName) return user.firstName.charAt(0).toUpperCase();
    if (user?.lastName) return user.lastName.charAt(0).toUpperCase();
    return "G";
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/90 backdrop-blur-md"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-5xl bg-[var(--background)] border border-white/10 rounded-3xl shadow-2xl flex flex-col h-[90vh] md:h-[95vh] md:max-h-[600px] overflow-hidden"
      >
        <div className="absolute top-4 right-4 z-50">
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-black/40 hover:bg-white/10 text-zinc-400 hover:text-white transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 w-full h-full overflow-hidden">
          <AnimatePresence mode="wait">
            {view === "plans" && !isPro ? (
              <motion.div
                key="plans"
                className="flex flex-col md:flex-row w-full h-full overflow-y-auto md:overflow-hidden"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
              >
                <FeatureList
                  isLoading={isLoading}
                  currentPlan={currentPlan}
                  selectedPlanKey={selectedPlanKey}
                />

                <PlansView
                  isLoading={isLoading}
                  plans={plans}
                  isLite={isLite}
                  selectedPlanKey={selectedPlanKey}
                  setSelectedPlanKey={setSelectedPlanKey}
                  billingCycle={billingCycle}
                  setBillingCycle={setBillingCycle}
                  currentPlan={currentPlan}
                  currentDiscount={currentDiscount}
                  formatCurrency={formatCurrency}
                  calculateDiscount={calculateDiscount}
                  onSwitchToCredits={() => setView("credits")}
                  onCheckout={(planWithDodoId) => {
                    handleCheckout(planWithDodoId.dodoProductId);
                  }}
                />
              </motion.div>
            ) : (
              <CreditsView
                user={user}
                packs={[]}
                isLoadingPacks={false}
                selectedPackIdx={selectedPackIdx}
                setSelectedPackIdx={setSelectedPackIdx}
                canPurchase={canPurchase}
                isPro={isPro}
                onBack={() => setView("plans")}
                onClose={onClose}
                onSwitchToPlans={() => setView("plans")}
                getInitials={getInitials}
                onCheckout={(pack) => {
                  handleCheckout(pack.dodoProductId);
                }}
              />
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
