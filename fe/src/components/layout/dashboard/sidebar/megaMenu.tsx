"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { createPortal } from "react-dom";
import { usePathname, useRouter } from "@/i18n/navigation";

interface MegaMenuProps {
  allFeatures: any;
  onFeatureClick: (id: string) => void;
  anchorRect: DOMRect | null;
}

export default function MegaMenu({
  allFeatures,
  onFeatureClick,
  anchorRect,
}: MegaMenuProps) {
  const t = useTranslations("menu");
  const tAI = useTranslations("studio");
  const pathname = usePathname();

  if (!anchorRect) return null;
  const router = useRouter();

  const handleItemClick = (id: string) => {
    if (pathname !== "/app") {
      router.push(`/app?target=${id}`);
    } else {
      if (onFeatureClick) onFeatureClick(id);
    }
  };

  const style: React.CSSProperties = {
    position: "fixed",
    top: anchorRect.bottom + 8,
    left: anchorRect.left,
    zIndex: 9999,
  };

  const MegaMenuItem = ({ id }: { id: string }) => {
    const item = allFeatures[id];
    if (!item) return null;
    return (
      <button
        onClick={() => handleItemClick(id)}
        className="cursor-pointer flex items-center gap-3 text-[13px] text-zinc-400 hover:text-white transition-all group w-full text-left"
      >
        <div className="text-zinc-300 group-hover:text-cyan-400 group-hover:scale-110 transition-all">
          <item.icon size={16} />
        </div>
        <span className="font-medium tracking-wide group-hover:translate-x-1 transition-transform">
          {item.name}
        </span>
      </button>
    );
  };

  const menuContent = (
    <motion.div
      id="mega-menu-portal"
      initial={{ opacity: 0, scale: 0.95, y: -10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, y: -10 }}
      transition={{ type: "spring", damping: 25, stiffness: 500 }}
      style={style}
      className="w-[1000px] bg-[#0a0a0a]/95 backdrop-blur-xl border border-white/10 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.8)] overflow-hidden origin-top-left"
    >
      <div className="flex items-center gap-8 px-8 py-4 border-b border-white/5 bg-white/[0.02]">
        <button className="text-xs font-bold uppercase tracking-[0.2em] border-b-2 border-cyan-500 pb-1 text-white">
          {t("easy_mode")}
        </button>
      </div>

      <div className="p-8 grid grid-cols-4 gap-15">
        <div className="space-y-4">
          <h3 className="text-[10px] font-black text-zinc-600 uppercase tracking-[0.15em]">
            {tAI("categories.video")}
          </h3>
          <div className="flex flex-col gap-3.5">
            <MegaMenuItem id="img2vid" />
            <MegaMenuItem id="text2vid" />
            <MegaMenuItem id="vid2vid" />
          </div>
        </div>
        <div className="space-y-4">
          <h3 className="text-[10px] font-black text-zinc-600 uppercase tracking-[0.15em]">
            {tAI("categories.image")}
          </h3>
          <div className="flex flex-col gap-3.5">
            <MegaMenuItem id="text2img" />
            <MegaMenuItem id="img2img" />
          </div>
        </div>
        <div className="space-y-4">
          <h3 className="text-[10px] font-black text-zinc-600 uppercase tracking-[0.15em]">
            {tAI("categories.avatar")}
          </h3>
          <div className="flex flex-col gap-3.5">
            <MegaMenuItem id="avatar" />
            <MegaMenuItem id="mimic" />
          </div>
        </div>
        <div className="space-y-8">
          <div className="space-y-4">
            <h3 className="text-[10px] font-black text-zinc-600 uppercase tracking-[0.15em]">
              {tAI("categories.shorts")}
            </h3>
            <div className="flex flex-col gap-3.5">
              <MegaMenuItem id="ai-shorts" />
            </div>
          </div>
          <div className="space-y-4">
            <h3 className="text-[10px] font-black text-zinc-600 uppercase tracking-[0.15em]">
              {tAI("categories.music")}
            </h3>
            <div className="flex flex-col gap-3.5">
              <MegaMenuItem id="ai-mv" />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );

  return createPortal(menuContent, document.body);
}
