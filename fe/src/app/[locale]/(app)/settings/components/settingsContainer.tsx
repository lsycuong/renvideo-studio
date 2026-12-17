"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  User,
  Mail,
  Lock,
  CreditCard,
  Bell,
  LogOut,
  Camera,
  Save,
  ChevronRight,
  ShieldCheck,
  Zap,MoreHorizontal
} from "lucide-react";
import { useAuthStore } from "@/stores/authStore";

export default function SettingsContainer() {
  const user = useAuthStore((state) => state.user);
  const [activeTab, setActiveTab] = useState("general");
  const [isLoading, setIsLoading] = useState(false);

  const tabs = [
    { id: "general", label: "General Info", icon: User },
    { id: "billing", label: "Plan & Billing", icon: CreditCard },
    { id: "security", label: "Security", icon: Lock },
    { id: "notifications", label: "Notifications", icon: Bell },
  ];

  const handleSave = () => {
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 1500); // Giả lập API
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white p-4 md:p-8 pt-20">
      <div className="max-w-6xl mx-auto">
        <header className="mb-10">
          <h1 className="text-3xl md:text-4xl font-black mb-3 tracking-tight">
            Account Settings
          </h1>
          <p className="text-zinc-500 font-medium text-sm md:text-base">
            Manage your personal information, subscription, and security preferences.
          </p>
        </header>

        <div className="flex flex-col lg:flex-row gap-10 items-start">
          {/* SIDEBAR NAVIGATION */}
          <nav className="w-full lg:w-72 shrink-0 space-y-2" aria-label="Settings navigation">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center justify-between px-5 py-4 rounded-[1.25rem] transition-all group ${
                    isActive
                      ? "bg-zinc-800/80 text-white border border-white/10 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)] ring-1 ring-white/5"
                      : "text-zinc-500 hover:text-zinc-300 hover:bg-white/[0.03]"
                  }`}
                  aria-current={isActive ? "true" : undefined}
                >
                  <div className="flex items-center gap-3">
                    <tab.icon
                      size={18}
                      className={isActive ? "text-cyan-400" : "text-zinc-600 group-hover:text-zinc-400"}
                      aria-hidden="true"
                    />
                    <span className="text-sm font-bold tracking-tight">{tab.label}</span>
                  </div>
                  {isActive && <ChevronRight size={14} className="text-cyan-400/50" aria-hidden="true" />}
                </button>
              );
            })}

            <div className="pt-6 mt-6 border-t border-white/5">
              <button className="w-full flex items-center gap-3 px-5 py-4 rounded-[1.25rem] text-red-400 hover:bg-red-500/10 transition-all font-black text-xs uppercase tracking-widest cursor-pointer">
                <LogOut size={18} aria-hidden="true" />
                Sign Out Account
              </button>
            </div>
          </nav>

          {/* MAIN CONTENT AREA */}
          <main className="flex-1 w-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="bg-[#111113] border border-white/5 rounded-[2.5rem] p-8 md:p-12 shadow-2xl relative overflow-hidden ring-1 ring-white/5"
              >
                {/* Background Decor */}
                <div className="absolute top-[-20%] right-[-20%] w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none" />
                <div className="absolute bottom-[-20%] left-[-20%] w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-[120px] pointer-events-none" />

                {/* GENERAL INFO TAB */}
                {activeTab === "general" && (
                  <div className="space-y-12 relative z-10">
                    <div className="flex flex-col sm:flex-row items-center gap-8">
                      <div className="relative group cursor-pointer">
                        <div className="w-28 h-28 rounded-full overflow-hidden border-2 border-zinc-700 ring-4 ring-black shadow-2xl transition-all group-hover:border-cyan-500">
                          <img
                            src={user?.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.email}`}
                            alt="Your Avatar"
                            className="w-full h-full object-cover transition-transform group-hover:scale-110"
                          />
                        </div>
                        <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity rounded-full backdrop-blur-[2px]">
                          <Camera size={28} className="text-white" />
                        </div>
                      </div>
                      <div className="text-center sm:text-left">
                        <h3 className="text-lg font-black text-white uppercase tracking-wider">Profile Picture</h3>
                        <p className="text-xs text-zinc-500 mt-2 font-medium">PNG, JPG or WEBP. Max size 5MB.</p>
                        <button className="mt-4 text-xs font-black text-cyan-400 hover:text-cyan-300 uppercase tracking-widest cursor-pointer transition-colors">
                          Change Image
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-2.5">
                        <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">Full Name</label>
                        <input
                          type="text"
                          defaultValue={user?.firstName ? `${user.firstName} ${user.lastName}` : ""}
                          className="w-full bg-zinc-900/40 border border-white/5 rounded-2xl px-5 py-4 text-sm font-medium focus:outline-none focus:border-cyan-500/30 focus:ring-1 focus:ring-cyan-500/30 transition-all text-white placeholder:text-zinc-600"
                          placeholder="Your full name"
                        />
                      </div>
                      <div className="space-y-2.5">
                        <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">Email Address</label>
                        <div className="relative">
                          <input
                            type="email"
                            defaultValue={user?.email}
                            disabled
                            className="w-full bg-black/20 border border-white/[0.03] rounded-2xl px-5 py-4 pl-12 text-sm text-zinc-500 cursor-not-allowed font-medium"
                          />
                          <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-700" aria-hidden="true" />
                        </div>
                      </div>
                      <div className="space-y-2.5 md:col-span-2">
                        <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">About Me (Bio)</label>
                        <textarea
                          rows={4}
                          className="w-full bg-zinc-900/40 border border-white/5 rounded-2xl px-5 py-4 text-sm font-medium focus:outline-none focus:border-cyan-500/30 focus:ring-1 focus:ring-cyan-500/30 transition-all text-white placeholder:text-zinc-600 resize-none leading-relaxed"
                          placeholder="Write a few lines about yourself..."
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* BILLING TAB */}
                {activeTab === "billing" && (
                  <div className="space-y-10 relative z-10">
                    <div className="p-8 rounded-3xl bg-gradient-to-br from-zinc-800/50 to-black border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6 relative shadow-inner">
                      <Zap className="absolute top-4 right-4 text-yellow-500/10" size={100} />
                      <div className="relative z-10">
                        <div className="text-[10px] text-zinc-500 uppercase font-black tracking-widest mb-2">Current Subscription</div>
                        <div className="flex items-center gap-3">
                          <h2 className="text-3xl font-black text-white tracking-tight">
                            {user?.tier === "pro" ? "Pro Creator" : "Free Explorer"}
                          </h2>
                          {user?.tier === "pro" ? (
                            <span className="bg-yellow-500/20 text-yellow-400 text-[10px] px-3 py-1 rounded-full font-black border border-yellow-500/20 uppercase tracking-widest">PRO ACTIVE</span>
                          ) : (
                             <span className="bg-zinc-800 text-zinc-500 text-[10px] px-3 py-1 rounded-full font-black border border-white/5 uppercase tracking-widest">Limited</span>
                          )}
                        </div>
                        <p className="text-[11px] text-zinc-400 mt-3 font-bold uppercase tracking-wider">
                          Next Renewal: <span className="text-zinc-200">December 24, 2025</span>
                        </p>
                      </div>
                      <div className="text-right shrink-0 relative z-10">
                        <div className="text-4xl font-black text-cyan-400 tabular-nums tracking-tighter">
                          {user?.credits}
                        </div>
                        <div className="text-[10px] text-zinc-500 uppercase font-black tracking-widest">Available Credits</div>
                      </div>
                    </div>

                    <div className="space-y-5">
                      <div className="flex items-center justify-between px-2">
                        <h3 className="text-xs font-black text-zinc-400 uppercase tracking-widest">Payment Method</h3>
                        <button className="text-[10px] font-black text-cyan-400 uppercase tracking-widest hover:text-cyan-300 transition-colors">Manage Cards</button>
                      </div>
                      <div className="flex items-center justify-between p-6 rounded-2xl bg-black/20 border border-white/5 transition-colors hover:border-white/10">
                        <div className="flex items-center gap-5">
                          <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                            <CreditCard className="text-zinc-200" size={24} aria-hidden="true" />
                          </div>
                          <div>
                            <div className="font-bold text-sm text-zinc-100 flex items-center gap-2">
                              Visa ending in 4242
                              <ShieldCheck size={14} className="text-emerald-500" />
                            </div>
                            <div className="text-xs text-zinc-500 mt-1 font-medium italic">Expires 12/2028</div>
                          </div>
                        </div>
                        <button className="p-2 text-zinc-600 hover:text-white transition-colors cursor-pointer">
                          <MoreHorizontal size={20} />
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* SAVE BUTTON */}
                <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <p className="text-[10px] text-zinc-600 font-bold uppercase tracking-widest flex items-center gap-2">
                    <ShieldCheck size={12} /> Data is secured with AES-256 encryption
                  </p>
                  <button
                    onClick={handleSave}
                    disabled={isLoading}
                    className="w-full sm:w-auto flex items-center justify-center gap-3 px-10 py-4 bg-white text-black hover:bg-zinc-200 rounded-2xl font-black text-xs uppercase tracking-widest transition-all active:scale-[0.97] disabled:opacity-50 disabled:cursor-not-allowed shadow-2xl"
                  >
                    {isLoading ? (
                      <div className="animate-spin w-4 h-4 border-2 border-black/30 border-t-black rounded-full" />
                    ) : (
                      <Save size={18} aria-hidden="true" />
                    )}
                    {isLoading ? "Saving..." : "Save Changes"}
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </main>
        </div>
      </div>
    </div>
  );
}
