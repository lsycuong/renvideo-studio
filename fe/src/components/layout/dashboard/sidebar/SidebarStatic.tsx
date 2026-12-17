"use client";

import {
  Plus,
  Home,
  Compass,
  Clapperboard,
  Video,
  Sparkles,
  Music,
  Camera,
  Smartphone,
  Wand2,
  LayoutGrid,
  Gift,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
} from "lucide-react";
import SidebarItem from "./sidebarItem";
import SidebarFooter from "./sidebarFooter";
import { useTranslations } from "next-intl";
import { useAuthStore } from "@/stores/authStore";
import MegaMenu from "./megaMenu";
import { AnimatePresence } from "framer-motion";
import { useFeatures } from "@/hooks/useFeatures";
import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import SidebarItemHome from "./sidebarItemHome";

interface SidebarStaticProps {
  onFeatureClick: (id: string) => void;
  activeFeature: string;
  setActiveFeature: (id: string) => void;
}

export default function SidebarStatic({
  onFeatureClick,
  activeFeature,
}: SidebarStaticProps) {
  const t = useTranslations("menu.side_bar");
  const { allFeatures } = useFeatures();
  const pathname = usePathname();

  const [showMegaMenu, setShowMegaMenu] = useState(false);
  const [anchorRect, setAnchorRect] = useState<DOMRect | null>(null);
  const [isTablet, setIsTablet] = useState(false);

  const buttonRef = useRef<HTMLButtonElement>(null);

  const user = useAuthStore((state) => state.user);
  const openSubModal = useAuthStore((state) => state.openSubModal);
  const isPro = user?.tier === "pro";

  // Logic theo dõi kích thước màn hình để truyền prop collapsed
  useEffect(() => {
    const handleResize = () => {
      setIsTablet(window.innerWidth < 1024);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Logic kiểm tra URL Active (hỗ trợ đa ngôn ngữ)
  const isPathActive = (path: string) => {
    const currentPath = pathname.replace(/^\/[a-z]{2}(\/|$)/, "/");
    return currentPath === path || currentPath.startsWith(`${path}/`);
  };

  // Các trang tĩnh không cho phép AI Studio sáng đèn
  const isStaticPage =
    isPathActive("/home") ||
    isPathActive("/explore") ||
    isPathActive("/my-creations") ||
    isPathActive("/refer");

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (showMegaMenu) {
        const isClickOnButton = buttonRef.current?.contains(target);
        const isClickInsidePortal = document
          .getElementById("mega-menu-portal")
          ?.contains(target);
        if (!isClickOnButton && !isClickInsidePortal) setShowMegaMenu(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [showMegaMenu]);

  const handleToggleMegaMenu = () => {
    if (buttonRef.current) {
      setAnchorRect(buttonRef.current.getBoundingClientRect());
    }
    setShowMegaMenu(!showMegaMenu);
  };

  return (
    <aside className="hidden md:flex flex-col h-full w-20 lg:w-56 bg-[var(--bgHome)] border-r border-white/5 overflow-hidden flex-shrink-0 transition-all duration-300">
      {/* 1. Header Section - Create Button */}
      <div className="p-4 flex justify-center">
        <div className="relative w-full">
          <button
            ref={buttonRef}
            onClick={handleToggleMegaMenu}
            className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl transition-all active:scale-95 z-[10] relative ${
              showMegaMenu
                ? "bg-zinc-800 text-white"
                : "bg-white text-black hover:bg-zinc-200"
            } w-full py-3 lg:py-2.5 shadow-lg`}
          >
            <Plus
              size={24}
              className={`flex-shrink-0 transition-transform duration-300 ${showMegaMenu ? "rotate-45" : ""}`}
            />
            <span className="hidden lg:block text-sm font-bold whitespace-nowrap overflow-hidden">
              {t("create_new")}
            </span>
          </button>

          <AnimatePresence>
            {showMegaMenu && (
              <MegaMenu
                allFeatures={allFeatures}
                anchorRect={anchorRect}
                onFeatureClick={(id) => {
                  onFeatureClick(id);
                  setShowMegaMenu(false);
                }}
              />
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* 2. Scrollable Content */}
      <div className="flex-1 overflow-y-auto min-h-0 custom-scrollbar overflow-x-hidden">
        {/* Main Navigation */}
        <div className="px-3 space-y-2 mb-8">
          <SidebarItem
            icon={<Home size={24} />}
            label={t("home")}
            href="/home"
            active={isPathActive("/home")}
            collapsed={isTablet}
          />
          <SidebarItem
            icon={<Compass size={24} />}
            label={t("explore")}
            href="/explore"
            active={isPathActive("/explore")}
            collapsed={isTablet}
          />
          <SidebarItem
            icon={<Clapperboard size={24} />}
            label="SEQ Studio"
            href="/timeline"
            active={isPathActive("/timeline")}
            collapsed={isTablet}
          />
        </div>

        {/* AI Studio Sections */}
        <div className="px-3 mb-8">
          <p className="hidden lg:block text-[11px] font-bold text-zinc-500 uppercase tracking-widest px-3 mb-4">
            AI Studio
          </p>
          <div className="space-y-2 flex flex-col items-center lg:items-stretch">
            <SidebarItemHome
              icon={<Video size={18} />}
              label="AI Video"
              onClick={() => onFeatureClick("text2vid")}
              active={
                activeFeature === "text2vid" || activeFeature === "img2vid"
              }
              collapsed={false}
            />
            <SidebarItemHome
              icon={<Wand2 size={18} />}
              label="AI Image"
              onClick={() => onFeatureClick("text2img")}
              active={
                activeFeature === "text2img" || activeFeature === "img2img"
              }
              collapsed={false}
            />
            <SidebarItemHome
              icon={<Sparkles size={18} />}
              label="AI Reference"
              onClick={() => onFeatureClick("ref2vid")}
              active={activeFeature === "ref2vid"}
              collapsed={false}
            />
            <SidebarItemHome
              icon={<Music size={18} />}
              label="AI MV"
              onClick={() => onFeatureClick("ai-mv")}
              active={activeFeature === "ai-mv"}
              collapsed={false}
            />
            <SidebarItemHome
              icon={<Camera size={18} />}
              label="AI AD Film"
              onClick={() => onFeatureClick("ad-film")}
              active={activeFeature === "ad-film"}
              collapsed={false}
            />
            <SidebarItemHome
              icon={<Smartphone size={18} />}
              label="AI Mimic"
              onClick={() => onFeatureClick("mimic")}
              active={activeFeature === "mimic"}
              collapsed={false}
            />
          </div>
        </div>

        {/* Workspace Section */}
        <div className="px-3 mb-8">
          <p className="hidden lg:block text-[11px] font-bold text-zinc-500 uppercase tracking-widest px-3 mb-4">
            {t("workspace")}
          </p>
          <div className="space-y-2 flex flex-col items-center lg:items-stretch">
            <SidebarItem
              icon={<LayoutGrid size={22} />}
              label={t("my_creations")}
              href="/my-creations"
              active={isPathActive("/my-creations")}
              collapsed={isTablet}
            />
            <SidebarItem
              icon={<Gift size={22} />}
              label={t("earn_credits")}
              href="/refer"
              active={isPathActive("/refer")}
              collapsed={isTablet}
            />
          </div>
        </div>

        {/* Footer info */}
        <div className="px-3 mb-6 flex justify-center lg:block">
          <SidebarFooter
            collapsed={isTablet}
            isPro={isPro}
            onUpgrade={openSubModal}
          />
        </div>

        {/* Social Connect - Ẩn hoàn toàn trên Tablet để tinh gọn */}
        {/* <div className="hidden lg:block px-3 mb-6">
          <p className="text-[11px] font-bold text-zinc-500 uppercase tracking-widest px-3 mb-2">
            Follow Us
          </p>
          <div className="flex items-center gap-1 px-2">
            <a
              href="#"
              className="p-2 rounded-lg hover:bg-white/5 text-zinc-400 hover:text-white transition-colors"
            >
              <Facebook size={18} />
            </a>
            <a
              href="#"
              className="p-2 rounded-lg hover:bg-white/5 text-zinc-400 hover:text-white transition-colors"
            >
              <Twitter size={18} />
            </a>
            <a
              href="#"
              className="p-2 rounded-lg hover:bg-white/5 text-zinc-400 hover:text-white transition-colors"
            >
              <Instagram size={18} />
            </a>
            <a
              href="#"
              className="p-2 rounded-lg hover:bg-white/5 text-zinc-400 hover:text-white transition-colors"
            >
              <Youtube size={18} />
            </a>
          </div>
        </div> */}
      </div>
    </aside>
  );
}
