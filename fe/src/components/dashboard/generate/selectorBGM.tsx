import { Music, Music2, Check } from "lucide-react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";

interface SelectorBGMProps {
  bgm: boolean;
  setBgm: (val: boolean) => void;
}

export default function SelectorBGM({ bgm, setBgm }: SelectorBGMProps) {
  const t = useTranslations("studio.generate");

  const options = [
    {
      label: t("bgm_options.with_music.label"),
      value: true,
      icon: <Music size={14} />,
      desc: t("bgm_options.with_music.desc"),
    },
    {
      label: t("bgm_options.no_music.label"),
      value: false,
      icon: <Music2 size={14} />,
      desc: t("bgm_options.no_music.desc"),
    },
  ];

  return (
    <div className="space-y-3">
      <label className="text-[10px] font-bold text-zinc-300 uppercase tracking-widest">
        {t("bgm_title")}
      </label>

      <div className="grid grid-cols-2 mt-2 gap-3">
        {options.map((opt) => {
          const isActive = bgm === opt.value;
          return (
            <button
              key={opt.label}
              type="button"
              onClick={() => setBgm(opt.value)}
              className={`relative cursor-pointer overflow-hidden group p-3 rounded-xl border transition-all duration-300 flex flex-col items-start gap-1.5 ${
                isActive
                  ? "bg-cyan-500/10 border-cyan-500/50 text-cyan-400 shadow-[0_0_25px_-10px_rgba(6,182,212,0.4)]"
                  : "bg-zinc-900/40 border-white/15 text-zinc-300 hover:border-cyan-300/30"
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="bgmActiveGlow"
                  className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent"
                />
              )}

              <div className="flex items-center justify-between w-full">
                <div
                  className={`p-1.5 rounded-lg ${
                    isActive ? "bg-cyan-500/20" : "bg-zinc-800"
                  }`}
                >
                  {opt.icon}
                </div>
                {isActive && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-4 h-4 rounded-full bg-cyan-500 flex items-center justify-center"
                  >
                    <Check size={10} className="text-black" />
                  </motion.div>
                )}
              </div>

              <div className="text-left">
                <p
                  className={`text-[11px] font-bold uppercase tracking-tight ${
                    isActive ? "text-cyan-300" : "text-zinc-200"
                  }`}
                >
                  {opt.label}
                </p>
                <p className="text-[9px] text-zinc-400 font-medium">
                  {opt.desc}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
