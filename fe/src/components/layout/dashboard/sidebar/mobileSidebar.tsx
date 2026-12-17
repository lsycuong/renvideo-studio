import {
  Brain,
  Menu,
  X,
  Home,
  Compass,
  LayoutGrid,
  Gift,
  Video,
  Image as ImageIcon,
} from "lucide-react";
import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAuthStore } from "@/stores/authStore";
import { useFeatures } from "@/hooks/useFeatures";
import { useTranslations } from "next-intl";

import MobileNavItem from "./mobileNavItem";
import MobileSidebarFooter from "./mobileSidebarFooter";

interface MobileSidebarProps {
  activeFeature: string;
  setActiveFeature: (id: string) => void;
}

export default function MobileSidebar({
  activeFeature,
  setActiveFeature,
}: MobileSidebarProps) {
  const t = useTranslations("menu.side_bar");
  const { allFeatures } = useFeatures(); // Lấy data features đã dịch

  const [showMobileSidebar, setShowMobileSidebar] = useState(false);
  const [mode, setMode] = useState<"video" | "image">("video");

  const openSubModal = useAuthStore((state) => state.openSubModal);
  const user = useAuthStore((state) => state.user);
  const isPro = user?.tier === "pro";

  // Lọc feature dựa trên mode
  const currentFeatures = useMemo(() => {
    return Object.values(allFeatures).filter((f: any) => f.mode === mode);
  }, [mode, allFeatures]);

  const closeSidebar = () => setShowMobileSidebar(false);

  const handleFeatureClick = (id: string) => {
    setActiveFeature(id);
    const url = new URL(window.location.href);
    url.searchParams.set("target", id);
    window.history.pushState({}, "", url.toString());
    closeSidebar();
  };

  return (
    <>
      {/* Trigger Button */}
      <button
        onClick={() => setShowMobileSidebar(true)}
        className="lg:hidden fixed top-3 left-5 z-50 p-2 bg-zinc-900 rounded-lg border border-white/10 shadow-lg"
      >
        <Menu className="w-6 h-6 text-white" />
      </button>

      <AnimatePresence>
        {showMobileSidebar && (
          <div className="fixed inset-0 z-[100] lg:hidden">
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeSidebar}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />

            {/* Sidebar Content */}
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="absolute inset-y-0 left-0 w-[280px] bg-[var(--background)] border-r border-white/10 flex flex-col shadow-2xl h-full"
            >
              {/* Header */}
              <div className="p-4 border-b border-white/5 flex items-center justify-between shrink-0">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-purple-500 flex items-center justify-center">
                    <Brain className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-lg font-black tracking-tighter text-white uppercase">
                    AI Studio
                  </span>
                </div>
                <button
                  onClick={closeSidebar}
                  className="p-2 hover:bg-white/10 rounded-full text-zinc-300 hover:text-white transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Body */}
              <div className="flex-1 overflow-y-auto px-3 py-4 custom-scrollbar">
                {/* Nav chính */}
                <div className="space-y-1">
                  <MobileNavItem
                    icon={<Home size={18} />}
                    label={t("home")}
                    href="/home"
                    onClick={closeSidebar}
                  />
                  <MobileNavItem
                    icon={<Compass size={18} />}
                    label={t("explore")}
                    href="/explore"
                    onClick={closeSidebar}
                  />
                </div>

                <div className="my-4 mx-2 h-px bg-white/5" />

                {/* Mode Switcher */}
                <div className="flex items-center gap-1 bg-zinc-900/50 p-1 rounded-xl mb-4 border border-white/5">
                  <button
                    onClick={() => setMode("image")}
                    className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-bold transition-all ${
                      mode === "image"
                        ? "bg-white text-black shadow-sm"
                        : "text-zinc-300 hover:text-zinc-300"
                    }`}
                  >
                    <ImageIcon size={14} /> Image
                  </button>
                  <button
                    onClick={() => setMode("video")}
                    className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-bold transition-all ${
                      mode === "video"
                        ? "bg-white text-black shadow-sm"
                        : "text-zinc-300 hover:text-zinc-300"
                    }`}
                  >
                    <Video size={14} /> Video
                  </button>
                </div>

                <div className="text-[10px] font-black text-zinc-600 uppercase tracking-[0.2em] mb-3 px-3">
                  {mode === "video" ? t("ai_video_tools") : t("ai_image_tools")}
                </div>

                {/* Feature List (Dynamic from useFeatures) */}
                <div className="space-y-1">
                  {currentFeatures.map((f: any) => (
                    <MobileNavItem
                      key={f.id}
                      icon={<f.icon size={18} />}
                      label={f.name} // Tên đã được dịch
                      active={activeFeature === f.id}
                      onClick={() => handleFeatureClick(f.id)}
                    />
                  ))}
                </div>

                <div className="my-4 mx-2 h-px bg-white/5" />

                <div className="text-[10px] font-black text-zinc-600 uppercase tracking-[0.2em] mb-3 px-3">
                  {t("workspace")}
                </div>
                <div className="space-y-1">
                  <MobileNavItem
                    icon={<LayoutGrid size={18} />}
                    label={t("my_creations")}
                    href="/my-creations"
                    onClick={closeSidebar}
                  />
                  <MobileNavItem
                    icon={<Gift size={18} />}
                    label={t("earn_credits")}
                    href="/refer"
                    onClick={closeSidebar}
                  />
                </div>
              </div>

              {/* Footer */}
              <MobileSidebarFooter
                isPro={isPro}
                onUpgrade={() => {
                  closeSidebar();
                  if (!isPro) openSubModal();
                }}
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
