"use client";

import React, { useState } from "react";
import {
  Sparkles,
  Zap,
  ArrowRight,
  Check,
  Minus,
  ChevronDown,
} from "lucide-react";
import { useAuthStore } from "@/stores/authStore";
import { useRouter } from "next/navigation";
import { createCheckoutSession } from "@/services/paymentService";
import { plans, faqs, DODO_PRODUCT_MAPPING } from "../constants/pricingData";

export default function PricingContainer() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">(
    "monthly"
  );
  const [hoveredPlan, setHoveredPlan] = useState<string | null>(null);
  const [openIndexes, setOpenIndexes] = useState<number[]>([]);
  const [isRedirecting, setIsRedirecting] = useState(false);

  const user = useAuthStore((state) => state.user);
  const openAuthModal = useAuthStore((state) => state.openAuthModal);
  const router = useRouter();

  const toggleFAQ = (idx: number) => {
    setOpenIndexes((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  const calculateAnnualPrice = (monthlyPrice: string) => {
    const price = parseInt(monthlyPrice);
    if (price === 0) return "0";
    const annualPrice = price * 12 * 0.8; // 20% discount
    return Math.round(annualPrice).toString();
  };

  const handlePlanSelection = async (plan: any) => {
    if (!user) {
      openAuthModal?.();
      return;
    }

    if (plan.id === "starter") {
      router.push("/app");
      return;
    }

    const dodoProductId = DODO_PRODUCT_MAPPING[plan.id]?.[billingCycle];

    if (!dodoProductId) {
      alert("This plan configuration is currently unavailable. Please try again later.");
      return;
    }

    setIsRedirecting(true);

    try {
      const response = await createCheckoutSession(
        dodoProductId,
        user.email,
        user.id.toString()
      );

      if (response.success && response.data?.checkout_url) {
        window.location.href = response.data.checkout_url;
      } else {
        throw new Error(response.message || "Invalid response from server");
      }
    } catch (error: any) {
      console.error("PayPal Checkout Error:", error);
      alert("Failed to initialize checkout: " + (error.message || "System error"));
      setIsRedirecting(false);
    }
  };

  const currentTier = user?.tier || "starter";
  const visiblePlans = plans.filter((plan) => {
    if (currentTier === "lite") {
      return plan.id !== "lite" && plan.id !== "starter";
    }
    if (currentTier === "pro") {
      return false; // Sẽ xử lý banner Pro riêng
    }
    return true;
  });

  return (
    <div className="container mx-auto max-w-7xl relative z-10">
      {/* Header Section */}
      <div className="text-center mb-24 space-y-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-white/10 text-zinc-400 text-[10px] font-black tracking-[0.2em] uppercase">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
          </span>
          Next-Gen Credits
        </div>

        <h2 className="text-5xl md:text-7xl font-black tracking-tight text-white">
          Plan & <span className="text-zinc-500">Pricing</span>
        </h2>

        <p className="text-zinc-500 max-w-xl mx-auto text-sm md:text-base font-medium leading-relaxed">
          Select the perfect plan to fuel your creative engine. Switch between
          monthly or annual billing to suit your workflow.
        </p>

        {currentTier !== "pro" && (
          <div className="flex justify-center pt-4">
            <div className="inline-flex p-1.5 rounded-[1.25rem] bg-zinc-900/80 border border-white/5 backdrop-blur-xl shadow-2xl">
              <button
                onClick={() => setBillingCycle("monthly")}
                className={`relative px-8 py-3 rounded-[0.875rem] text-sm font-black uppercase tracking-widest transition-all duration-300 cursor-pointer ${
                  billingCycle === "monthly"
                    ? "bg-white text-black shadow-xl scale-105"
                    : "text-zinc-500 hover:text-zinc-300"
                }`}
              >
                Monthly
              </button>

              <button
                onClick={() => setBillingCycle("annual")}
                className={`relative px-8 py-3 rounded-[0.875rem] text-sm font-black uppercase tracking-widest transition-all duration-300 cursor-pointer flex items-center gap-2 ${
                  billingCycle === "annual"
                    ? "bg-white text-black shadow-xl scale-105"
                    : "text-zinc-500 hover:text-zinc-300"
                }`}
              >
                Yearly
                <span
                  className={`px-2 py-0.5 text-[9px] rounded-full uppercase tracking-tighter transition-colors ${
                    billingCycle === "annual"
                      ? "bg-black text-white"
                      : "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                  }`}
                >
                  -20%
                </span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Pricing Grid */}
      {currentTier === "pro" ? (
        <div className="mb-20 text-center p-12 rounded-[3rem] border transition-all duration-500 bg-zinc-900/40 border-emerald-500/20 shadow-[0_0_60px_-15px_rgba(16,185,129,0.15)] max-w-2xl mx-auto relative overflow-hidden group">
           <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(16,185,129,0.1),transparent_70%)] pointer-events-none" />
           <div className="relative z-10">
            <div className="w-20 h-20 mx-auto bg-black border border-emerald-500/30 rounded-3xl flex items-center justify-center mb-8 shadow-2xl group-hover:scale-110 transition-transform">
              <Sparkles className="w-10 h-10 text-emerald-400" />
            </div>
            <h3 className="text-3xl md:text-5xl font-black tracking-tight text-white mb-6">
              Ultimate Status: PRO
            </h3>
            <p className="text-zinc-400 leading-relaxed font-medium">
              You've reached the peak of the creative ecosystem. All limits are
              unleashed. Go build something extraordinary.
            </p>
          </div>
        </div>
      ) : (
        <div
          className={`grid grid-cols-1 gap-8 mb-20 ${
            visiblePlans.length === 1
              ? "max-w-md mx-auto"
              : visiblePlans.length === 2
              ? "max-w-4xl mx-auto lg:grid-cols-2"
              : "lg:grid-cols-3"
          }`}
        >
          {visiblePlans.map((plan) => (
            <div
              key={plan.id}
              className="relative group h-full"
              onMouseEnter={() => setHoveredPlan(plan.id)}
              onMouseLeave={() => setHoveredPlan(null)}
            >
              {plan.badge && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-30">
                  <div className="px-5 py-2 rounded-full border border-white/20 bg-black/80 backdrop-blur-xl text-[10px] font-black tracking-[0.2em] uppercase flex items-center gap-2 shadow-2xl text-white">
                    <Zap size={14} className="text-cyan-400" />
                    {plan.badge}
                  </div>
                </div>
              )}

              <div
                className={`relative h-full rounded-[2.5rem] border transition-all duration-500 flex flex-col overflow-hidden bg-[#0c0c0e] hover:bg-[#111114] ${
                  plan.popular ? "border-white/20 ring-1 ring-white/10" : "border-white/5"
                }`}
              >
                <div className="p-10 border-b border-white/5 relative">
                  <div className="w-16 h-16 rounded-2xl bg-zinc-900 border border-white/10 flex items-center justify-center mb-8 group-hover:rotate-6 transition-transform shadow-inner">
                    {React.cloneElement(plan.icon as React.ReactElement<any>, {
                      className: "w-8 h-8 text-white",
                    })}
                  </div>
                  <h3 className="text-3xl font-black tracking-tight text-white mb-2 italic">
                    {plan.name}
                  </h3>
                  <p className="text-zinc-500 text-sm font-medium mb-10">
                    {plan.description}
                  </p>

                  <div className="flex items-baseline gap-2 mb-8">
                    <span className="text-6xl font-black tracking-tight text-white">
                      $
                      {billingCycle === "annual"
                        ? calculateAnnualPrice(plan.price)
                        : plan.price}
                    </span>
                    <span className="text-zinc-600 font-bold text-xs uppercase tracking-widest">
                      /{billingCycle === "annual" ? "year" : "mo"}
                    </span>
                  </div>

                  <button
                    onClick={() => handlePlanSelection(plan)}
                    disabled={isRedirecting}
                    className={`w-full py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] transition-all active:scale-95 flex items-center justify-center gap-3 shadow-2xl cursor-pointer ${
                      plan.popular
                        ? "bg-white text-black hover:bg-zinc-200"
                        : "bg-zinc-900 text-white border border-white/10 hover:bg-zinc-800"
                    } ${isRedirecting ? "opacity-50 cursor-not-allowed" : ""}`}
                  >
                    {isRedirecting ? "Connecting..." : plan.cta}
                    {!isRedirecting && <ArrowRight size={18} />}
                  </button>
                </div>

                <div className="p-10 flex-grow">
                  <p className="text-[10px] font-black text-zinc-600 uppercase tracking-widest mb-8">
                    Tier Privileges
                  </p>
                  <div className="space-y-5">
                    {plan.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-4">
                        {feature.included ? (
                          <div className="mt-1 flex-shrink-0">
                            <Check size={14} className="text-cyan-400 stroke-[3]" />
                          </div>
                        ) : (
                          <Minus size={14} className="mt-1 text-zinc-700" />
                        )}
                        <span
                          className={`text-sm font-medium ${
                            feature.included ? "text-zinc-300" : "text-zinc-600"
                          } ${feature.highlight ? "text-white font-black" : ""}`}
                        >
                          {feature.text}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* FAQ Section */}
      <div className="mb-32 mt-20">
        <h3 className="text-3xl md:text-5xl font-black text-white text-center mb-16 tracking-tight">
          Common Questions
        </h3>
        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndexes.includes(idx);
            return (
              <div
                key={idx}
                className="rounded-3xl bg-[#0c0c0e] border border-white/5 overflow-hidden transition-all hover:border-white/10"
              >
                <button
                  onClick={() => toggleFAQ(idx)}
                  className="w-full p-8 flex items-center justify-between text-left group cursor-pointer"
                >
                  <div className="flex items-center gap-5">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${
                      isOpen ? "bg-white text-black" : "bg-zinc-900 text-zinc-500"
                    }`}>
                      {faq.icon}
                    </div>
                    <span className="font-black text-zinc-200 tracking-tight">
                      {faq.question}
                    </span>
                  </div>
                  <ChevronDown
                    size={20}
                    className={`text-zinc-600 transition-transform duration-500 ${
                      isOpen ? "rotate-180 text-white" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-8 pb-8 pl-[4.75rem]">
                    <div className="h-px bg-white/5 mb-6" />
                    <p className="text-zinc-400 font-medium leading-relaxed italic">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
