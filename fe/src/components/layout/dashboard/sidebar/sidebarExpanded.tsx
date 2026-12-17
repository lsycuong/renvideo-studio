import {
  Plus,
  Home,
  Compass,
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
import { useSearchParams } from "next/navigation";

interface SidebarExpandedProps {
  onFeatureClick: (id: string) => void;
  activeFeature: string;
  setActiveFeature: (id: string) => void;
  onClose?: () => void;
}

export default function SidebarExpanded({
  onFeatureClick,
  activeFeature,
  setActiveFeature,
  onClose,
}: SidebarExpandedProps) {
  const t = useTranslations("menu.side_bar");
  const { allFeatures } = useFeatures();

  const searchParams = useSearchParams();
  const [mode, setMode] = useState<"video" | "image">("video");
  const [showMegaMenu, setShowMegaMenu] = useState(false);
  const [anchorRect, setAnchorRect] = useState<DOMRect | null>(null);

  const buttonRef = useRef<HTMLButtonElement>(null);

  const user = useAuthStore((state) => state.user);
  const openSubModal = useAuthStore((state) => state.openSubModal);
  const isPro = user?.tier === "pro";

  // Đồng bộ từ URL vào State
  useEffect(() => {
    const target = searchParams.get("target");
    if (target && allFeatures[target] && target !== activeFeature) {
      setActiveFeature(target);
    }
  }, [searchParams, allFeatures, activeFeature, setActiveFeature]);

  // Tự động chuyển Mode khi activeFeature thay đổi
  useEffect(() => {
    const currentFeatureObj = allFeatures[activeFeature] as any;
    if (
      currentFeatureObj &&
      currentFeatureObj.mode &&
      currentFeatureObj.mode !== mode
    ) {
      setMode(currentFeatureObj.mode as "video" | "image");
    }
  }, [activeFeature, allFeatures, mode]);

  const handleToggleMegaMenu = () => {
    if (buttonRef.current) {
      setAnchorRect(buttonRef.current.getBoundingClientRect());
    }
    setShowMegaMenu(!showMegaMenu);
  };

  useEffect(() => {
    const updateRect = () => {
      if (showMegaMenu && buttonRef.current) {
        setAnchorRect(buttonRef.current.getBoundingClientRect());
      }
    };
    window.addEventListener("resize", updateRect);
    return () => window.removeEventListener("resize", updateRect);
  }, [showMegaMenu]);

  return (
    <div className="flex flex-col h-screen w-56 bg-[var(--background)] border-r border-white/5 overflow-hidden">
      {/* 1. Header Section - Cố định */}
      <div className="p-4">
        <div className="relative">
          <button
            ref={buttonRef}
            onClick={handleToggleMegaMenu}
            className={`flex cursor-pointer items-center justify-center gap-2 rounded-lg transition-all active:scale-95 z-[110] relative ${
              showMegaMenu
                ? "bg-zinc-800 text-white ring-1 ring-white/20"
                : "bg-white text-black hover:bg-zinc-200"
            } w-full py-2.5 px-4`}
          >
            <Plus
              size={20}
              className={`transition-transform duration-300 ${
                showMegaMenu ? "rotate-45" : ""
              }`}
            />
            <span className="text-sm font-bold">{t("create_new")}</span>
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
      <div className="flex-1 overflow-y-auto min-h-0 custom-scrollbar">
        {/* Main Navigation */}
        <div className="px-3 space-y-1 mb-6">
          <SidebarItem
            icon={<Home size={18} />}
            label={t("home")}
            href="/home"
            collapsed={false}
          />
          <SidebarItem
            icon={<Compass size={18} />}
            label={t("explore")}
            href="/explore"
            collapsed={false}
          />
        </div>

        {/* AI Studio Sections */}
        <div className="px-3 mb-6">
          <p className="text-[11px] font-bold text-zinc-500 uppercase tracking-widest px-3 mb-2">
            AI Studio
          </p>
          <div className="space-y-1">
            <SidebarItem
              icon={<Video size={18} />}
              label="AI Video"
              onClick={() => onFeatureClick("text2vid")}
              active={
                activeFeature === "text2vid" || activeFeature === "img2vid"
              }
              collapsed={false}
            />
            <SidebarItem
              icon={<Wand2 size={18} />}
              label="AI Image"
              onClick={() => onFeatureClick("text2img")}
              active={
                activeFeature === "text2img" || activeFeature === "img2img"
              }
              collapsed={false}
            />
            <SidebarItem
              icon={<Sparkles size={18} />}
              label="AI Reference"
              onClick={() => onFeatureClick("ref2vid")}
              active={activeFeature === "ref2vid"}
              collapsed={false}
            />
            <SidebarItem
              icon={<Music size={18} />}
              label="AI MV"
              onClick={() => onFeatureClick("ai-mv")}
              active={activeFeature === "ai-mv"}
              collapsed={false}
            />
            <SidebarItem
              icon={<Camera size={18} />}
              label="AI AD Film"
              onClick={() => onFeatureClick("ad-film")}
              active={activeFeature === "ad-film"}
              collapsed={false}
            />
            <SidebarItem
              icon={<Smartphone size={18} />}
              label="AI Mimic"
              onClick={() => onFeatureClick("mimic")}
              active={activeFeature === "mimic"}
              collapsed={false}
            />
          </div>
        </div>

        {/* Workspace Section */}
        <div className="px-3 mb-6">
          <p className="text-[11px] font-bold text-zinc-500 uppercase tracking-widest px-3 mb-2">
            {t("workspace")}
          </p>
          <div className="space-y-1">
            <SidebarItem
              icon={<LayoutGrid size={18} />}
              label={t("my_creations")}
              href="/my-creations"
              collapsed={false}
            />
            <SidebarItem
              icon={<Gift size={18} />}
              label={t("earn_credits")}
              href="/refer"
              collapsed={false}
            />
          </div>
        </div>

        <div className="px-3 mb-6">
          <SidebarFooter
            collapsed={false}
            isPro={isPro}
            onUpgrade={openSubModal}
          />
        </div>

        {/* Social Connect Section */}
        {/* <div className="px-3 mb-6">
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

        <div className="mb-16 flex" />
      </div>
    </div>
  );
}
