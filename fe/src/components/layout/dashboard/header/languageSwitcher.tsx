"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Globe, ChevronRight, Check } from "lucide-react";
import { useTranslations, useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { useTransition } from "react";

const languages = [
  { name: "English", code: "en" },
  { name: "Tiếng Việt", code: "vi" },
];

interface LanguageSwitcherProps {
  isLangOpen: boolean;
  setIsLangOpen: (isOpen: boolean) => void;
}

export default function LanguageSwitcher({
  isLangOpen,
  setIsLangOpen,
}: LanguageSwitcherProps) {
  const t = useTranslations("common");
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  const handleLanguageChange = (newLocale: string) => {
    if (newLocale === locale) {
      setIsLangOpen(false);
      return;
    }

    startTransition(() => {
      router.replace(pathname, { locale: newLocale });

      router.refresh();

      setIsLangOpen(false);
    });
  };
  return (
    <div className="relative">
      <button
        onClick={(e) => {
          e.stopPropagation();
          setIsLangOpen(!isLangOpen);
        }}
        className={`cursor-pointer w-full flex items-center justify-between px-3 py-2.5 rounded-xl transition-all group ${
          isLangOpen
            ? "bg-white/10 text-white"
            : "text-zinc-300 hover:bg-white/5 hover:text-white"
        }`}
      >
        <div className="flex items-center gap-3">
          <Globe
            size={16}
            className={
              isLangOpen ? "text-cyan-400" : "group-hover:text-cyan-400"
            }
          />
          <span className="text-sm font-semibold">{t("language")}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-zinc-300 font-bold uppercase">
            {languages.find((l) => l.code === locale)?.name}
          </span>
          <ChevronRight
            size={14}
            className={`transition-transform duration-300 ${
              isLangOpen ? "rotate-90" : ""
            }`}
          />
        </div>
      </button>

      <AnimatePresence>
        {isLangOpen && (
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            className="bg-[#181818] mr-1 border border-white/10 rounded-2xl shadow-2xl backdrop-blur-xl ring-1 ring-white/5 z-[70] flex flex-col relative w-full mt-2 mb-1 max-h-[170px] md:absolute md:right-[calc(100%+12px)] md:top-0 md:w-48 md:mt-0 md:mb-0 md:max-h-[260px]"
          >
            <div className="sticky top-0 rounded-t-3xl bg-[#181818] z-1">
              <div className="text-[10px] font-black text-zinc-300 px-3 py-2.5 uppercase tracking-widest border-b border-white/5">
                {t("select_language")}
              </div>
            </div>

            <div className="overflow-y-auto custom-scrollbar p-1.5 flex flex-col gap-1">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  disabled={isPending}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleLanguageChange(lang.code);
                  }}
                  className="w-full cursor-pointer flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-white/5 text-sm transition-all group shrink-0"
                >
                  <span
                    className={
                      locale === lang.code
                        ? "text-cyan-400 font-bold"
                        : "text-zinc-400 group-hover:text-white"
                    }
                  >
                    {lang.name}
                  </span>
                  {locale === lang.code && (
                    <Check size={14} className="text-cyan-400" />
                  )}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
