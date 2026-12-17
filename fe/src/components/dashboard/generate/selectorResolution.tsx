import { Check, ChevronDown, Settings2 } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslations } from "next-intl";

export default function ResolutionSelector({
  resolution,
  setResolution,
  activeResConfig,
}: any) {
  const t = useTranslations("studio.generate");
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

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

  return (
    <div className="space-y-3">
      <label className="text-[10px] font-bold text-zinc-300 uppercase tracking-widest">
        {t("resolution")}
      </label>

      <div className="relative mt-2" ref={dropdownRef}>
        {/* Button Trigger */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className={`relative cursor-pointer overflow-hidden w-full p-3 rounded-xl transition-all duration-300 flex items-center justify-between group border ${
            isOpen
              ? "bg-cyan-500/10 border-cyan-500/50 text-cyan-400 shadow-[0_0_25px_-10px_rgba(6,182,212,0.4)]"
              : "bg-zinc-900/40 border-white/15 text-zinc-300 hover:border-cyan-300/30 hover:bg-zinc-900/60"
          }`}
        >
          {" "}
          {isOpen && (
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_1px_3px_rgba(6,182,212,0.5)]" />
          )}
          <div className="flex items-center gap-2.5">
            <div
              className={`p-1.5 rounded-lg transition-colors ${
                isOpen ? "bg-cyan-500/20" : "bg-zinc-800"
              }`}
            >
              <Settings2
                size={14}
                className={isOpen ? "text-cyan-400" : "text-zinc-300"}
              />
            </div>
            <span className="text-xs font-bold">
              {resolution}
              {resolution === activeResConfig?.default
                ? ` (${t("default_label")})`
                : ""}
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
                {activeResConfig?.available.map((res: string) => {
                  const isSelected = resolution === res;
                  return (
                    <button
                      key={res}
                      type="button"
                      onClick={() => {
                        setResolution(res);
                        setIsOpen(false);
                      }}
                      className={`w-full cursor-pointer px-3 py-2.5 text-left rounded-lg transition-all flex items-center justify-between group ${
                        isSelected ? "bg-white/5" : "hover:bg-white/5"
                      }`}
                    >
                      <div className="flex flex-col">
                        <span
                          className={`text-xs font-bold ${
                            isSelected
                              ? "text-cyan-400"
                              : "text-zinc-400 group-hover:text-zinc-200"
                          }`}
                        >
                          {res}
                        </span>
                        {res === activeResConfig.default && (
                          <span className="text-[9px] text-zinc-600 font-medium">
                            {t("recommended_hint")}
                          </span>
                        )}
                      </div>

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
