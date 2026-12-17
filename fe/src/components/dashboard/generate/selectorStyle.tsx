import { Check, ChevronDown, Palette } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslations } from "next-intl";

interface SelectorStyleProps {
  selectedStyle: string;
  setSelectedStyle: (style: string) => void;
  currentModel: any;
}

export default function SelectorStyle({
  selectedStyle,
  setSelectedStyle,
  currentModel,
}: SelectorStyleProps) {
  const t = useTranslations("studio.generate");
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const availableStyles = currentModel?.style || [];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (availableStyles.length === 0) {
    return null;
  }

  return (
    <div className="space-y-3">
      <label className="text-[10px] font-bold text-zinc-300 uppercase tracking-widest">
        {t("style")}
      </label>

      <div className="relative mt-2" ref={dropdownRef}>
        {/* Button Trigger */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className={`relative cursor-pointer overflow-hidden w-full p-3 rounded-xl transition-all duration-300 flex items-center justify-between group border ${
            isOpen
              ? "bg-cyan-500/10 border-cyan-500/50 text-cyan-400 shadow-[0_0_25px_-10px_rgba(6,182,212,0.4)]"
              : "bg-zinc-900/40 border-white/15 text-zinc-300 hover:border-cyan-300/30"
          }`}
        >
          {isOpen && (
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_1px_3px_rgba(6,182,212,0.5)]" />
          )}

          <div className="flex items-center gap-2.5">
            <div
              className={`p-1.5 rounded-lg transition-colors ${
                isOpen ? "bg-cyan-500/20" : "bg-zinc-800"
              }`}
            >
              <Palette
                size={14}
                className={isOpen ? "text-cyan-400" : "text-zinc-300"}
              />
            </div>
            <span className="text-xs font-bold uppercase tracking-tight">
              {selectedStyle}
            </span>
          </div>

          <ChevronDown
            className={`w-4 h-4 text-zinc-300 transition-transform duration-500 ${
              isOpen ? "rotate-180 text-cyan-400" : ""
            }`}
          />
        </button>

        {/* Dropdown Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              className="absolute z-[100] mt-2 w-full rounded-2xl border border-white/10 bg-[var(--surface)] shadow-2xl overflow-hidden backdrop-blur-xl"
            >
              <div className="p-1.5 space-y-0.5">
                {availableStyles.map((s: string) => {
                  const isSelected = selectedStyle === s;
                  return (
                    <button
                      key={s}
                      type="button"
                      onClick={() => {
                        setSelectedStyle(s);
                        setIsOpen(false);
                      }}
                      className={`w-full cursor-pointer px-3 py-2.5 text-left rounded-lg transition-all flex items-center justify-between group ${
                        isSelected ? "bg-cyan-500/10" : "hover:bg-white/5"
                      }`}
                    >
                      <span
                        className={`text-xs font-bold uppercase ${
                          isSelected
                            ? "text-cyan-400"
                            : "text-zinc-400 group-hover:text-zinc-200"
                        }`}
                      >
                        {s}
                      </span>

                      {isSelected && (
                        <div className="w-5 h-5 rounded-full bg-cyan-500/20 flex items-center justify-center">
                          <Check className="w-3 h-3 text-cyan-400" />
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
