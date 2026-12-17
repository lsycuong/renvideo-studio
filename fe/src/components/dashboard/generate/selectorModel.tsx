import { Sparkles, Zap, Check, ChevronDown, Brain } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ModelConfig } from "../../constants/models";
import { useTranslations } from "next-intl";

interface SelectModelProps {
  value: string;
  onChange: (modelId: string) => void;
  models: ModelConfig[];
}

export default function SelectModel({
  value,
  onChange,
  models,
}: SelectModelProps) {
  const t = useTranslations("studio.generate");
  const [isModelOpen, setIsModelOpen] = useState(false);
  const modelRef = useRef<HTMLDivElement>(null);

  const selectedModelData = models.find((m) => m.id === value) || models[0];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (modelRef.current && !modelRef.current.contains(target)) {
        setIsModelOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (!models || models.length <= 1) {
    return null;
  }
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <div className="p-1.5 bg-cyan-500/10 rounded-lg">
          <Brain size={16} className="text-cyan-400" />
        </div>
        <h2 className="font-bold text-[11px] text-zinc-300 uppercase tracking-[0.2em]">
          {t("model")}
        </h2>
      </div>

      <div className="relative" ref={modelRef}>
        <button
          onClick={() => setIsModelOpen(!isModelOpen)}
          className={`relative cursor-pointer overflow-hidden w-full p-3 lg:px-4 rounded-xl transition-all duration-300 flex items-center justify-between group border ${
            isModelOpen
              ? "bg-cyan-500/10 border-cyan-500/50 text-cyan-400 shadow-[0_0_25px_-10px_rgba(6,182,212,0.4)]"
              : "bg-zinc-900/40 border-white/15 text-zinc-300 hover:border-cyan-300/30"
          }`}
        >
          {isModelOpen && (
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_1px_3px_rgba(6,182,212,0.5)]" />
          )}

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-cyan-500/10 flex items-center justify-center border border-cyan-500/20">
              <Sparkles className="w-5 h-5 text-cyan-400" />
            </div>
            <div className="text-left">
              <div className="font-bold text-sm lg:text-base text-white">
                {selectedModelData?.name}
              </div>
              <div className="text-[11px] lg:text-xs text-zinc-300 font-medium">
                {selectedModelData?.quality} • {selectedModelData?.speed}
              </div>
            </div>
          </div>
          <ChevronDown
            className={`w-5 h-5 text-zinc-300 transition-transform duration-500 ${
              isModelOpen ? "rotate-180 text-cyan-400" : ""
            }`}
          />
        </button>

        <AnimatePresence>
          {isModelOpen && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              className="absolute z-[999] mt-2 w-full rounded-2xl border border-white/10 bg-[var(--surface)] shadow-2xl overflow-hidden backdrop-blur-xl"
            >
              <div className="max-h-[400px] overflow-y-auto custom-scrollbar p-2 space-y-1">
                {models.map((model) => {
                  const isSelected = value === model.id;
                  return (
                    <button
                      key={model.id}
                      onClick={() => {
                        onChange(model.id);
                        setIsModelOpen(false);
                      }}
                      className={`w-full cursor-pointer p-3 text-left rounded-xl transition-all group relative ${
                        isSelected ? "bg-white/5" : "hover:bg-white/[0.02]"
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className={`w-10 h-10 rounded-lg flex items-center justify-center border transition-colors ${
                            isSelected
                              ? "bg-cyan-500/20 border-cyan-500/50"
                              : "bg-zinc-800 border-white/5"
                          }`}
                        >
                          <Zap
                            className={`w-5 h-5 ${
                              isSelected ? "text-cyan-400" : "text-zinc-300"
                            }`}
                          />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-sm text-white">
                              {model.name}
                            </span>
                            {model.isPro && (
                              <span className="text-[9px] px-1.5 py-0.5 bg-cyan-500 text-black font-black rounded italic">
                                PRO
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-zinc-300 line-clamp-1">
                            {model.description}
                          </p>
                        </div>
                        {isSelected && (
                          <Check className="w-4 h-4 text-cyan-400" />
                        )}
                      </div>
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
