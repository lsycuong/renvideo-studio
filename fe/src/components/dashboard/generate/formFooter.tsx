import { Database, Info, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import { useTranslations } from "next-intl";

interface FormFooterProps {
  totalCredits: number;
  currentModelName: string;
  resolution: string;
  duration: number;
  isLoading: boolean;
  isGenerateDisabled: boolean;
  handleGenerateClick: () => void;
}

export default function FormFooter({
  totalCredits,
  currentModelName,
  resolution,
  duration,
  isLoading,
  isGenerateDisabled,
  handleGenerateClick,
}: FormFooterProps) {
  const t = useTranslations("studio.generate");
  const [showTooltip, setShowTooltip] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Logic Tooltip
  const handleMouseEnter = () => {
    if (window.innerWidth >= 1024) {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      setShowTooltip(true);
    }
  };

  const handleMouseLeave = () => {
    if (window.innerWidth >= 1024) {
      timeoutRef.current = setTimeout(() => setShowTooltip(false), 500);
    }
  };

  // Click outside to close tooltip
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setShowTooltip(false);
      }
    };
    if (showTooltip) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("touchstart", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, [showTooltip]);

  return (
    <div className="px-4 pb-4 pt-3 bg-[var(--surface)] border-t border-white/5 space-y-4 relative z-[10]">
      <div className="flex items-center justify-between px-1 relative">
        <div className="flex items-center gap-2" ref={containerRef}>
          <Database size={16} className="text-yellow-500 fill-yellow-500/10" />
          <span className="text-[13px] font-bold text-zinc-300">
            {t("required_label")}
          </span>
          <div className="relative flex items-center h-full">
            <Info
              size={14}
              className={`transition-colors cursor-pointer outline-none ${
                showTooltip ? "text-white" : "text-zinc-300 hover:text-zinc-300"
              }`}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              onClick={() => setShowTooltip(!showTooltip)}
            />
            <AnimatePresence>
              {showTooltip && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                  className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-60 bg-[var(--surface)] border border-white/10 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] p-4 z-[110] backdrop-blur-xl pointer-events-auto"
                >
                  <div className="text-[12px] font-black text-white mb-2 pb-2 border-b border-white/5 uppercase tracking-wider">
                    {t("tooltip_title")}
                  </div>
                  <div className="space-y-2.5">
                    <div className="flex justify-between text-[11px] text-zinc-400 font-medium">
                      <span>
                        {t("model_label", { name: currentModelName })}
                      </span>
                      <span className="text-white font-bold">{resolution}</span>
                    </div>
                    <div className="flex justify-between text-[11px] text-zinc-400 font-medium">
                      <span>{t("duration_label")}</span>
                      <span className="text-white font-bold">{duration}s</span>
                    </div>
                    <div className="h-px bg-white/5 my-2" />
                    <div className="flex justify-between items-center">
                      <span className="text-[11px] font-bold text-zinc-300 uppercase">
                        {t("estimated_label")}
                      </span>
                      <span className="text-yellow-500 font-black text-sm">
                        {totalCredits} {t("credits_suffix")}
                      </span>
                    </div>
                  </div>
                  <div className="absolute top-full left-1/2 -translate-x-1/2 border-[6px] border-transparent border-t-[#1a1a1e]" />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-xl font-black text-white tracking-tighter">
            {totalCredits}
          </span>
          <span className="text-[10px] text-zinc-300 font-black uppercase tracking-widest mt-1">
            {t("credits_suffix")}
          </span>
        </div>
      </div>

      <button
        onClick={handleGenerateClick}
        disabled={isGenerateDisabled}
        className="relative group w-full py-4 -mt-1 rounded-2xl overflow-hidden transition-all active:scale-[0.98] disabled:opacity-20 disabled:grayscale cursor-pointer disabled:cursor-not-allowed"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-600 group-hover:from-cyan-400 group-hover:to-blue-500 transition-all" />
        <div className="relative flex items-center justify-center gap-3">
          {isLoading ? (
            <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
          ) : (
            <>
              <Sparkles
                size={20}
                className="group-hover:translate-x-0.5 transition-transform"
              />
              <span className="text-white font-black text-sm uppercase tracking-[0.15em]">
                {t("generate")}
              </span>
            </>
          )}
        </div>
      </button>
    </div>
  );
}
