"use client";

import { Brain, Menu, ChevronLeft, Gift, Sparkles } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { motion } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import { useAuthStore } from "@/stores/authStore";
import { useTranslations } from "next-intl";

import UserBalance from "./userBalance";
import UserMenu from "./userMenu";
import NotificationMenu from "./notificationMenu";

interface HeaderProps {
  setSidebarCollapsed?: (collapsed: boolean) => void;
  sidebarCollapsed?: boolean;
  bgHome?: boolean;
}

export default function Header({
  setSidebarCollapsed,
  sidebarCollapsed,
  bgHome,
}: HeaderProps) {
  const t = useTranslations("header");
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const _hasHydrated = useAuthStore((state) => state._hasHydrated);

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = async () => {
    await logout();
    setIsMenuOpen(false);
  };

  const headingFlexClass = sidebarCollapsed || !!bgHome ? "hidden" : "flex";
  const headingMarginClass = sidebarCollapsed || !!bgHome ? "ml-15" : "";

  return (
    <header
      className={`h-16 flex items-center justify-between px-4 lg:px-6 z-50 flex-shrink-0 relative ${bgHome ? "bg-[var(--bgHome)]" : " bg-[var(--background)]"}`}
    >
      {/* Left: Logo & Toggle */}
      <div className="flex items-center gap-6">
        {setSidebarCollapsed && (
          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="p-2 hover:bg-white/10 cursor-pointer rounded-lg transition-colors hidden lg:block text-zinc-200 hover:text-white"
            aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {sidebarCollapsed ? (
              <Menu className="w-5 h-5" aria-hidden="true" />
            ) : (
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        )}

        <Link href="/">
          <div className="items-center flex flex-row gap-3 min-w-[150px]">
            <div
              className={`lg:flex w-8 h-8 rounded-lg bg-white text-black items-center justify-center shadow-lg shadow-cyan-500/20 ${
                headingFlexClass
              }`}
            >
              <Sparkles className="w-5 h-5 " />
            </div>
            <h1
              className={`text-xl font-bold tracking-tight text-white lg:ml-0 transition-all duration-300 ${headingMarginClass}`}
            >
              OMni<span className="text-white/50 font-light">AI</span>
            </h1>
          </div>
        </Link>
      </div>

      {/* Right: Actions & Profile */}
      <div className="flex items-center gap-4">
        {/* Banner "AI Agent Now Open" - Giữ nguyên nếu cần */}
        <button className="hidden sm:flex relative group overflow-hidden px-4 py-[7px] rounded-full flex-col items-center justify-center border border-white/30 bg-gradient-to-r from-[#d64545] via-[#7b4aff] to-[#020617] cursor-pointer transition-all duration-300 hover:border-white/40">
          <span className="text-xs text-white tracking-wide relative z-10 drop-shadow-lg">
            {t("ai_agent_open")}
          </span>
        </button>

        {!_hasHydrated ? (
          <UserBalance user={user} />
        ) : user ? (
          <>
            <div className="flex md:hidden lg:flex items-center gap-3">
              <div className="hidden md:block relative group">
                <Link
                  href="/refer"
                  className="flex items-center gap-2 px-3 py-2 bg-zinc-900/40 border border-white/10 rounded-xl hover:bg-zinc-800 transition-all text-sm font-medium text-white hover:border-sky-500/30"
                >
                  <Gift size={16} className="text-sky-400" />
                  <span>{t("earn_credits")}</span>
                </Link>
              </div>

              <Link href="/pricing" className="hidden md:block relative group">
                <div className="flex items-center gap-2 px-3 py-2 bg-zinc-900/40 hover:bg-zinc-900 transaction duration-300 border border-white/10 rounded-xl text-sm font-medium text-sky-400">
                  <Sparkles
                    size={16}
                    className="text-sky-400 fill-sky-400/20"
                  />
                  <span>{user.credits}</span>
                  <span className="text-zinc-600 font-light">|</span>
                  <span className="text-cyan-300 font-bold">
                    {t("sale_badge")}
                  </span>
                </div>
              </Link>
            </div>
            <div className="flex items-center gap-3">
              <NotificationMenu />
            </div>

            {/* Dropdown Menu Container */}
            <div className="relative" ref={menuRef}>
              <UserBalance
                user={user}
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              />
              <UserMenu
                isOpen={isMenuOpen}
                user={user}
                onLogout={handleLogout}
              />
            </div>
          </>
        ) : (
          <div className="flex items-center gap-3">
            <Link href="/sign-in">
              <motion.button
                whileTap={{ scale: 0.95 }}
                className="cursor-pointer relative group px-6 py-2.5 rounded-4xl font-bold text-sm tracking-wide overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-100 to-cyan-500 transition-all duration-300 group-hover:opacity-90" />
                <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity blur-md" />
                <span className="relative flex items-center text-black">
                  {t("sign_in")}
                </span>
              </motion.button>
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
