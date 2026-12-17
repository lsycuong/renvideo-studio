"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  LayoutGrid,
  CreditCard,
  Share2,
  User,
  Settings2,
  LogOut,
} from "lucide-react";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import MenuLink from "./menuLink";
import LanguageSwitcher from "./languageSwitcher";
import { useState } from "react";

interface UserMenuProps {
  isOpen: boolean;
  user: any;
  onLogout: () => void;
}

export default function UserMenu({ isOpen, user, onLogout }: UserMenuProps) {
  const t = useTranslations("menu");
  const [isLangOpen, setIsLangOpen] = useState(false);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 12, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 8, scale: 0.96 }}
          transition={{ duration: 0.15, ease: "easeOut" }}
          className="absolute right-0 mt-3 w-64 bg-[var(--surface)]/95 border border-white/10 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] p-2 z-[60] backdrop-blur-2xl ring-1 ring-white/5"
        >
          <div className="flex flex-col gap-0.5">
            <MenuLink
              icon={<Sparkles size={16} />}
              label={t("AI")}
              color="text-white"
              bold
              href="/app"
            />
            <MenuLink
              icon={<LayoutGrid size={16} />}
              label={t("my_creations")}
              href="/my-creations"
            />
            <MenuLink
              icon={<CreditCard size={16} />}
              label={t("pricing")}
              href="/pricing"
            />

            <LanguageSwitcher
              isLangOpen={isLangOpen}
              setIsLangOpen={setIsLangOpen}
            />

            <div className="h-px bg-white/5 my-1.5 mx-2" />

            <Link href="/refer" className="px-1.5 py-1.5">
              <button className="w-full cursor-pointer relative overflow-hidden group/refer px-4 py-1 rounded-xl bg-gradient-to-tr from-[#d64545] via-[#7b4aff] to-[#020617] border border-white/40 hover:border-white/60 transition-all active:scale-[0.98]">
                <div className="flex items-center gap-3 relative z-10">
                  <div className="p-2 bg-white/10 rounded-lg shadow-inner">
                    <Share2 size={18} className="text-white " />
                  </div>
                  <div className="text-left">
                    <div className="text-xs font-black text-white uppercase tracking-tight">
                      {t("refer_friend")}
                    </div>
                    <div className="text-[10px] text-white/70 font-medium">
                      {t("get_credits", { amount: 500 })}
                    </div>
                  </div>
                </div>
              </button>
            </Link>

            <MenuLink
              icon={<User size={16} />}
              label={t("profile")}
              color="text-zinc-300 hover:text-white"
              bold
              href={`/profile/${user.userName}`}
            />

            <MenuLink
              icon={<Settings2 size={16} />}
              label={t("my_account")}
              color="text-cyan-400"
              bold
              href="/settings"
            />

            <div className="h-px bg-white/5 my-1.5 mx-2" />
            <button
              onClick={onLogout}
              className="w-full cursor-pointer flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-red-500/10 text-red-400 hover:text-red-300 transition-all group text-sm font-semibold"
            >
              <LogOut
                size={16}
                className="group-hover:-translate-x-1 transition-transform"
              />
              <span>{t("logout")}</span>
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
