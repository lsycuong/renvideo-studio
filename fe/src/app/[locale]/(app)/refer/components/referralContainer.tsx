"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Gift,
  Copy,
  CheckCircle2,
  Users,
  Coins,
  TrendingUp,
  Share2,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { useAuthStore } from "@/stores/authStore";

export default function ReferralContainer() {
  const user = useAuthStore((state) => state.user);
  const [isCopied, setIsCopied] = useState(false);

  // Mock Data (Thực tế bạn sẽ lấy từ API)
  const referralCode = user?.userName
    ? user.userName.toUpperCase()
    : "FELIX123";
  const referralLink = `https://opthousand.com/register?ref=${referralCode}`;

  const stats = [
    {
      label: "Total Referrals",
      value: "0",
      icon: Users,
      color: "text-cyan-400",
      bg: "bg-cyan-400/10",
    },
    {
      label: "Credits Earned",
      value: "0",
      icon: Coins,
      color: "text-yellow-400",
      bg: "bg-yellow-400/10",
    },
    {
      label: "Conversion Rate",
      value: "0%",
      icon: TrendingUp,
      color: "text-emerald-400",
      bg: "bg-emerald-400/10",
    },
  ];

  const handleCopy = () => {
    navigator.clipboard.writeText(referralLink);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white p-4 md:p-8 pt-20 md:pt-15 overflow-hidden relative">
      {/* Background Ambience */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* HERO SECTION */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-bold uppercase tracking-wider mb-4"
          >
            <Sparkles size={12} aria-hidden="true" />
            Referral Program
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-black mb-4 tracking-tight leading-tight"
          >
            Invite Friends. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
              Get Free Credits.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-zinc-400 max-w-xl mx-auto text-lg font-medium"
          >
            Share your unique link and earn{" "}
            <span className="text-white font-bold">50 credits</span> for every
            friend who signs up and creates their first video.
          </motion.p>
        </div>

        {/* LINK CARD */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-[#111113] border border-white/10 rounded-3xl p-2 md:p-3 max-w-2xl mx-auto shadow-2xl mb-16 flex flex-col md:flex-row gap-2"
        >
          <div className="flex-1 bg-black/50 rounded-2xl border border-white/5 px-4 py-3 flex items-center justify-between overflow-hidden">
            <div className="flex flex-col min-w-0">
              <span className="text-[10px] text-zinc-500 font-black uppercase tracking-widest">
                Your Referral Link
              </span>
              <span className="text-sm md:text-base font-mono text-zinc-300 truncate">
                {referralLink}
              </span>
            </div>
          </div>
          <button
            onClick={handleCopy}
            className={`flex items-center justify-center gap-2 px-8 py-4 md:py-0 rounded-2xl font-black text-xs uppercase tracking-widest transition-all active:scale-95 cursor-pointer ${
              isCopied
                ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/20"
                : "bg-white text-black hover:bg-zinc-200"
            }`}
             aria-label={isCopied ? "Copied to clipboard" : "Copy referral link to clipboard"}
          >
            {isCopied ? <CheckCircle2 size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
            {isCopied ? "Copied!" : "Copy Link"}
          </button>
        </motion.div>

        {/* STATS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + idx * 0.1 }}
              className="bg-zinc-900/40 border border-white/5 rounded-2xl p-6 backdrop-blur-sm relative overflow-hidden group hover:border-white/10 transition-colors"
            >
              <div
                className={`absolute top-0 right-0 p-3 rounded-bl-2xl ${stat.bg} ${stat.color}`}
              >
                <stat.icon size={20} aria-hidden="true" />
              </div>
              <div className="text-3xl font-black text-white mb-1">
                {stat.value}
              </div>
              <div className="text-[10px] text-zinc-500 font-black uppercase tracking-[0.2em]">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* HOW IT WORKS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <h2 className="text-2xl font-black flex items-center gap-3 text-white tracking-tight">
              <Gift className="text-cyan-400" aria-hidden="true" />
              How it works
            </h2>

            <div className="space-y-6">
              {[
                {
                  title: "Send Invitation",
                  desc: "Send your referral link to your friends via email or social media.",
                  step: "01",
                },
                {
                  title: "Registration",
                  desc: "They sign up for an account using your link.",
                  step: "02",
                },
                {
                  title: "Get Rewarded",
                  desc: "You earn credits as soon as they make their first generation.",
                  step: "03",
                },
              ].map((item) => (
                <div key={item.step} className="flex gap-5 group">
                  <div className="w-12 h-12 rounded-2xl bg-zinc-900 border border-white/5 flex items-center justify-center font-black text-zinc-600 group-hover:text-cyan-400 group-hover:border-cyan-500/30 group-hover:bg-cyan-500/5 transition-all shrink-0">
                    {item.step}
                  </div>
                  <div className="pt-1">
                    <h3 className="text-white font-bold mb-1 tracking-tight">
                      {item.title}
                    </h3>
                    <p className="text-sm text-zinc-400 leading-relaxed font-medium">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Box */}
          <div className="bg-gradient-to-br from-cyan-950/40 to-purple-950/40 border border-white/5 rounded-[2rem] p-10 relative overflow-hidden text-center md:text-left shadow-2xl">
            <div className="relative z-10">
              <h3 className="text-2xl font-black text-white mb-3 tracking-tight">
                Ready to earn?
              </h3>
              <p className="text-zinc-400 mb-8 text-sm font-medium leading-relaxed max-w-xs">
                There is no limit to how many friends you can refer. Join the community and build your collection!
              </p>
              <div className="flex gap-3 justify-center md:justify-start">
                <button className="bg-[#1DA1F2] hover:bg-[#1a94df] text-white p-4 rounded-2xl transition-all hover:scale-110 active:scale-95 shadow-lg group" aria-label="Share on X (Twitter)">
                  <Share2 size={20} className="group-hover:rotate-12 transition-transform" aria-hidden="true" />
                </button>
                <button
                  onClick={handleCopy}
                  className="flex-1 bg-white text-black font-black text-xs uppercase tracking-widest px-6 py-4 rounded-2xl hover:bg-zinc-200 transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-2 shadow-xl"
                >
                  Share Link <ArrowRight size={16} aria-hidden="true" />
                </button>
              </div>
            </div>
            {/* Decor */}
            <Gift
              className="absolute -bottom-10 -right-10 text-white/[0.03] rotate-12"
              size={240}
              aria-hidden="true"
            />
          </div>
        </div>

        {/* LATEST REFERRALS TABLE */}
        <div className="mt-20 pt-16 border-t border-white/5 pb-20">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-black text-white tracking-tight uppercase">Latest Referrals</h3>
            <span className="text-[10px] font-black uppercase tracking-widest text-zinc-500 bg-zinc-900 px-3 py-1.5 rounded-full border border-white/5">
              Live Updates
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-zinc-400">
              <thead className="text-[10px] uppercase bg-zinc-900 text-zinc-500 font-black tracking-[0.2em]">
                <tr>
                  <th className="px-6 py-4 rounded-l-2xl">User</th>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 rounded-r-2xl text-right">
                    Reward
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {[1, 2].map((i) => (
                  <tr key={i} className="hover:bg-white/[0.02] transition-colors group">
                    <td className="px-6 py-5 font-bold text-zinc-300">
                      user_{i}***@gmail.com
                    </td>
                    <td className="px-6 py-5 text-zinc-500 text-xs">Dec 24, 2025</td>
                    <td className="px-6 py-5">
                      <span className="bg-emerald-500/10 text-emerald-400 px-2.5 py-1 rounded text-[10px] font-black uppercase tracking-widest border border-emerald-500/20">
                        {i % 2 === 0 ? "Completed" : "In Progress"}
                      </span>
                    </td>
                    <td className="px-6 py-5 text-right font-black text-cyan-400 tabular-nums">
                      +50 CREDITS
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
