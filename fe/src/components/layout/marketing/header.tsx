"use client";

import { useState, useEffect, useRef, useTransition } from "react";
import {
  Menu,
  X,
  ChevronDown,
  LogOut,
  LayoutDashboard,
  Settings,
  Sparkles,
  Globe,
  Check,
  Home,
} from "lucide-react";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { useAuthStore } from "@/stores/authStore";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslations, useLocale } from "next-intl";

// --- Configuration ---
const NAVIGATION_ITEMS = [
  { id: "home", labelKey: "home", href: "/home" },
  {
    id: "videoAi",
    labelKey: "videoAi",
    submenu: [
      {
        labelKey: "textToVideo",
        descKey: "textToVideoDesc",
        href: "/app?target=text2vid",
      },
      {
        labelKey: "imageToVideo",
        descKey: "imageToVideoDesc",
        href: "/app?target=img2vid",
      },
      {
        labelKey: "referenceVideo",
        descKey: "referenceVideoDesc",
        href: "/app?target=ref2vid",
      },
      {
        labelKey: "mimicMotionVideo",
        descKey: "mimicMotionVideoDesc",
        href: "/app?target=mimic",
      },
      {
        labelKey: "aiMusicVideo",
        descKey: "aiMusicVideo",
        href: "/features/ai-mv",
      },
      {
        labelKey: "aiFilm",
        descKey: "aiFilm",
        href: "/features/ad-film",
      },
    ],
  },
  {
    id: "imageAi",
    labelKey: "imageAi",
    submenu: [
      {
        labelKey: "textToImage",
        descKey: "textToImageDesc",
        href: "/app?target=text2img",
      },
      {
        labelKey: "imageToImage",
        descKey: "imageToImageDesc",
        href: "/app?target=img2img",
      },
    ],
  },
  { id: "pricing", labelKey: "pricing", href: "/pricing" },
];

const LANGUAGES = [
  { name: "English", code: "en" },
  { name: "Tiếng Việt", code: "vi" },
];

export default function Header() {
  const t = useTranslations("header");
  const { user, logout, _hasHydrated } = useAuthStore();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () =>
      window.innerWidth >= 1024 && setMobileMenuOpen(false);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const headerClass = isScrolled
    ? "bg-black/80 backdrop-blur-md border-b border-white/10 py-3"
    : "bg-transparent py-5";

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out ${headerClass}`}
      >
        <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
          {/* --- LOGO --- */}
          <Link href="/" className="flex items-center gap-2 z-50">
            <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-black">
              <Sparkles className="w-5 h-5 fill-current" />
            </div>
            <span className="text-xl font-bold text-white tracking-tight">
              OMni<span className="text-white/50 font-light">AI</span>
            </span>
          </Link>

          {/* --- DESKTOP NAVIGATION --- */}
          <nav className="hidden lg:flex items-center gap-8">
            {NAVIGATION_ITEMS.map((item) => (
              <DesktopNavItem key={item.id} item={item} t={t} />
            ))}
          </nav>

          {/* --- ACTIONS --- */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Nút đổi ngôn ngữ Desktop */}
            <LanguagePicker />

            {!_hasHydrated ? (
              <div className="w-24 h-9 bg-white/10 rounded-full animate-pulse" />
            ) : user ? (
              <UserDropdown user={user} logout={logout} t={t} />
            ) : (
              <div className="flex items-center gap-4">
                <Link
                  href="/sign-in"
                  className="text-sm font-medium text-white/70 hover:text-white transition-colors"
                >
                  {t("sign_in")}
                </Link>
                <Link
                  href="/app"
                  className="group relative px-5 py-2 rounded-full bg-white text-black text-sm font-bold overflow-hidden transition-all hover:shadow-[0_0_20px_-5px_rgba(255,255,255,0.4)]"
                >
                  <span className="relative z-10">{t("startNow")}</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-200 to-purple-200 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </Link>
              </div>
            )}
          </div>

          {/* --- MOBILE TOGGLE --- */}
          <div className="flex lg:hidden items-center gap-4 z-50">
            <LanguagePicker hideLabelOnMobile />
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-white relative"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <MobileMenu
            items={NAVIGATION_ITEMS}
            user={user}
            logout={logout}
            t={t}
            closeMenu={() => setMobileMenuOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}

// ==========================================
// NEW: Language Picker Component
// ==========================================
function LanguagePicker({
  hideLabelOnMobile = false,
}: {
  hideLabelOnMobile?: boolean;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();
  const containerRef = useRef<HTMLDivElement>(null);

  const currentLang = LANGUAGES.find((l) => l.code === locale) || LANGUAGES[0];

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      )
        setIsOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSwitch = (code: string) => {
    if (code === locale) return setIsOpen(false);
    startTransition(() => {
      router.replace(pathname, { locale: code });
      setIsOpen(false);
    });
  };

  return (
    <div className="relative" ref={containerRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-full hover:bg-white/5 text-white/70 hover:text-white transition-all text-sm font-medium border border-transparent hover:border-white/10"
      >
        <Globe
          size={16}
          className={isPending ? "animate-spin text-cyan-400" : ""}
        />
        <span className={hideLabelOnMobile ? "hidden sm:inline" : ""}>
          {currentLang.name}
        </span>
        <ChevronDown
          size={12}
          className={`transition-transform ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="absolute top-full right-0 mt-2 w-40 bg-[#111] border border-white/10 rounded-xl shadow-2xl overflow-hidden z-50 p-1"
          >
            {LANGUAGES.map((lang) => (
              <button
                key={lang.code}
                onClick={() => handleSwitch(lang.code)}
                className="w-full cursor-pointer flex items-center justify-between px-3 py-2 text-sm text-white/70 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
              >
                {lang.name}
                {locale === lang.code && (
                  <Check size={14} className="text-cyan-400" />
                )}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// --- Các Sub-components khác (đã được cập nhật để dùng translate) ---

function DesktopNavItem({ item, t }: { item: any; t: any }) {
  const [hover, setHover] = useState(false);
  if (!item.submenu) {
    return (
      <Link
        href={item.href}
        className="text-sm font-medium text-white/70 hover:text-white transition-colors"
      >
        {t(item.labelKey)}
      </Link>
    );
  }
  return (
    <div
      className="relative"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <button className="flex items-center gap-1 text-sm font-medium text-white/70 hover:text-white transition-colors py-2">
        {t(item.labelKey)}
        <ChevronDown
          size={14}
          className={`transition-transform duration-200 ${
            hover ? "rotate-180" : ""
          }`}
        />
      </button>
      <AnimatePresence>
        {hover && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="absolute top-full left-1/2 -translate-x-1/2 pt-2 w-64"
          >
            <div className="bg-[#0f0f0f]/95 backdrop-blur-xl border border-white/10 rounded-xl overflow-hidden shadow-2xl p-1">
              {item.submenu.map((sub: any, idx: number) => (
                <Link
                  key={idx}
                  href={sub.href}
                  className="block px-4 py-3 rounded-lg hover:bg-white/10 transition-colors group"
                >
                  <div className="text-sm font-medium text-white group-hover:text-blue-300 transition-colors">
                    {t(sub.labelKey)}
                  </div>
                  <div className="text-xs text-white/40 mt-0.5">
                    {t(sub.descKey)}
                  </div>
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function UserDropdown({ user, logout, t }: { user: any; logout: any; t: any }) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      )
        setIsOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-3 pl-1 pr-3 py-1 rounded-full bg-white/5 border border-white/5 hover:border-white/20 transition-all"
      >
        <img
          src={
            user.avatar ||
            "https://api.dicebear.com/7.x/avataaars/svg?seed=" + user.email
          }
          alt="User"
          className="w-8 h-8 rounded-full bg-white/10 object-cover"
        />
        <ChevronDown size={14} className="text-white/50" />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="absolute top-full right-0 mt-2 w-56 bg-[#111] border border-white/10 rounded-xl shadow-2xl overflow-hidden z-50"
          >
            <div className="p-4 border-b border-white/5">
              <p className="text-sm font-medium text-white truncate">
                {user.fullName}
              </p>
              <p className="text-xs text-white/40 truncate">{user.email}</p>
            </div>
            <div className="p-1">
              <Link
                href="/home"
                className="flex items-center gap-2 px-3 py-2 text-sm text-white/70 hover:text-white hover:bg-white/5 rounded-lg"
              >
                <Home size={16} /> {t("home")}
              </Link>
              <Link
                href="/app"
                className="flex items-center gap-2 px-3 py-2 text-sm text-white/70 hover:text-white hover:bg-white/5 rounded-lg"
              >
                <LayoutDashboard size={16} /> {t("dashboard")}
              </Link>
              <Link
                href="/settings"
                className="flex items-center gap-2 px-3 py-2 text-sm text-white/70 hover:text-white hover:bg-white/5 rounded-lg"
              >
                <Settings size={16} /> {t("settings")}
              </Link>
            </div>
            <div className="p-1 border-t border-white/5">
              <button
                onClick={logout}
                className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-400 hover:bg-red-500/10 rounded-lg"
              >
                <LogOut size={16} /> {t("logout")}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function MobileMenu({ items, user, logout, t, closeMenu }: any) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-40 bg-black/95 backdrop-blur-xl pt-24 px-6 flex flex-col"
    >
      <div className="flex-1 overflow-y-auto space-y-6">
        {items.map((item: any) => (
          <div
            key={item.id}
            className="border-b border-white/5 pb-4 last:border-0"
          >
            {item.submenu ? (
              <div className="space-y-4">
                <span className="text-xs font-bold text-white/30 uppercase tracking-widest">
                  {t(item.labelKey)}
                </span>
                <div className="grid gap-4 pl-2">
                  {item.submenu.map((sub: any, idx: number) => (
                    <Link
                      key={idx}
                      href={sub.href}
                      onClick={closeMenu}
                      className="block"
                    >
                      <div className="text-lg font-medium text-white">
                        {t(sub.labelKey)}
                      </div>
                      <div className="text-sm text-white/50">
                        {t(sub.descKey)}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                href={item.href}
                onClick={closeMenu}
                className="text-2xl font-medium text-white block"
              >
                {t(item.labelKey)}
              </Link>
            )}
          </div>
        ))}
      </div>
      <div className="py-8 mt-auto border-t border-white/10">
        {user ? (
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={
                  user.avatar ||
                  "https://api.dicebear.com/7.x/avataaars/svg?seed=" +
                    user.email
                }
                className="w-10 h-10 rounded-full bg-white/10"
              />
              <div>
                <div className="text-white font-medium">{user.fullName}</div>
                <div className="text-cyan-400 text-sm">
                  {user.credits} Credits
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Link
                href="/app"
                onClick={closeMenu}
                className="flex items-center justify-center gap-2 py-3 bg-white text-black font-bold rounded-lg"
              >
                AI
              </Link>
              <button
                onClick={() => {
                  logout();
                  closeMenu();
                }}
                className="flex items-center justify-center gap-2 py-3 border border-white/10 text-white font-medium rounded-lg"
              >
                Logout
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            <Link
              href="/sign-in"
              onClick={closeMenu}
              className="flex items-center justify-center py-3 border border-white/20 text-white font-medium rounded-lg"
            >
              {t("sign_in")}
            </Link>
            <Link
              href="/app"
              onClick={closeMenu}
              className="flex items-center justify-center py-3 bg-white text-black font-bold rounded-lg"
            >
              {t("start")}
            </Link>
          </div>
        )}
      </div>
    </motion.div>
  );
}
