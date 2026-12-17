import { Settings2, Mic, Info, VolumeX, Volume2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { ASPECT_LIST } from "@/constants/aspect";
import ResolutionSelector from "./selectorResolution";
import SelectorStyle from "./selectorStyle";
import SelectorBGM from "./selectorBGM";
import { useAuthStore } from "@/stores/authStore";
import { useRef, useEffect } from "react";
import { useTranslations } from "next-intl";

interface FormSettingsProps {
  activeConfig: any;
  currentModel: any;
  selectedRatio: string;
  setSelectedRatio: (v: string) => void;
  duration: number;
  setDuration: (v: number) => void;
  resolution: string;
  setResolution: (v: string) => void;
  activeResConfig: any;
  selectedStyle: string;
  setSelectedStyle: (v: string) => void;
  bgm: boolean;
  setBgm: (v: boolean) => void;
  voiceEnabled: boolean;
  setVoiceEnabled: (v: boolean) => void;
  generationType: string;
  isImageGeneration: boolean;
  isVideoGeneration: boolean;
}

export default function FormSettings({
  activeConfig,
  currentModel,
  selectedRatio,
  setSelectedRatio,
  duration,
  setDuration,
  resolution,
  setResolution,
  activeResConfig,
  selectedStyle,
  setSelectedStyle,
  bgm,
  setBgm,
  voiceEnabled,
  setVoiceEnabled,
  generationType,
  isImageGeneration,
  isVideoGeneration,
}: FormSettingsProps) {
  const t = useTranslations("studio.generate");
  const openVoiceModal = useAuthStore((state) => state.openVoiceModal);
  const selectedVoiceName = useAuthStore((state) => state.selectedVoiceName);
  const isMimic = generationType === "mimic";
  const isOneClickMV = generationType === "one-click-mv";

  const supportsAspectRatio =
    currentModel?.aspectRatios &&
    currentModel.aspectRatios.length > 0 &&
    (!activeConfig.inputs.image ||
      generationType === "reference2video" ||
      isImageGeneration ||
      isMimic);

  const supportsDuration =
    !isImageGeneration &&
    !isOneClickMV &&
    !isMimic &&
    currentModel?.durations &&
    currentModel.durations.length > 0;

  const supportsResolution = !!activeResConfig;
  const supportsStyle =
    !isOneClickMV &&
    !isMimic &&
    currentModel?.style &&
    currentModel.style.length > 0;

  let supportsBGM = false;

  supportsBGM = isVideoGeneration && !isMimic && !isOneClickMV;

  const supportsMimicAudio = isMimic;

  const toggleSectionRef = useRef<HTMLDivElement>(null);
  const voiceButtonRef = useRef<HTMLButtonElement>(null);
  const prevBgmRef = useRef(bgm);

  useEffect(() => {
    if (voiceEnabled && voiceButtonRef.current) {
      const timer = setTimeout(() => {
        voiceButtonRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
        });
      }, 200);
      return () => clearTimeout(timer);
    }
  }, [voiceEnabled]);

  useEffect(() => {
    const isToggledOn = !prevBgmRef.current && bgm;
    if (isToggledOn && isVideoGeneration && toggleSectionRef.current) {
      const timer = setTimeout(() => {
        toggleSectionRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
        });
      }, 200);
      prevBgmRef.current = bgm;
      return () => clearTimeout(timer);
    }
    prevBgmRef.current = bgm;
  }, [bgm, isVideoGeneration]);

  const hasAnySettings =
    supportsAspectRatio ||
    supportsDuration ||
    supportsResolution ||
    supportsStyle ||
    supportsBGM ||
    supportsMimicAudio;

  if (!hasAnySettings) {
    return (
      <section className="space-y-4 pt-6 border-t border-white/5">
        <div className="flex items-center gap-2">
          <Settings2 size={14} className="text-zinc-500" />
          <h2 className="font-bold text-[11px] text-zinc-500 uppercase tracking-[0.2em]">
            Output Configuration
          </h2>
        </div>
        <div className="p-4 rounded-xl bg-zinc-900/30 border border-white/5 flex items-start gap-3">
          <Info size={16} className="text-cyan-500 mt-0.5 shrink-0" />
          <div className="space-y-1">
            <p className="text-xs text-zinc-300 font-bold">Auto Configuration</p>
            <p className="text-[10px] text-zinc-500 leading-relaxed">
              This mode automatically optimizes parameters (aspect ratio,
              duration, resolution) based on your input media.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="space-y-6 pt-6 border-t border-white/5">
      <div className="flex items-center gap-2">
        <Settings2 size={14} className="text-zinc-300" />
        <h2 className="font-bold text-[11px] text-zinc-300 uppercase tracking-[0.2em]">
          {t("output_title")}
        </h2>
      </div>

      {/* 1. ASPECT RATIO SECTION */}
      {supportsAspectRatio && (
        <div className="grid grid-cols-4 gap-3">
          {ASPECT_LIST.map((ratio) => {
            if (!currentModel?.aspectRatios?.includes(ratio.value)) return null;

            const isActive = selectedRatio === ratio.value;
            return (
              <button
                key={ratio.value}
                onClick={() => setSelectedRatio(ratio.value)}
                className={`relative cursor-pointer overflow-hidden group py-2 rounded-2xl border transition-all duration-300 flex flex-col items-center justify-center gap-2 ${
                  isActive
                    ? "bg-cyan-500/10 border-cyan-500/50 text-cyan-400 shadow-[0_0_25px_-10px_rgba(6,182,212,0.4)]"
                    : "bg-zinc-900/40 border-white/15 text-zinc-300 hover:border-cyan-300/30 hover:bg-zinc-900/60"
                }`}
              >
                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      layoutId="activeGlow"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 bg-gradient-to-b from-cyan-500/10 to-transparent"
                    />
                  )}
                </AnimatePresence>
                <div
                  className={`relative z-10 transition-all duration-500 ${
                    isActive
                      ? "scale-110 rotate-0"
                      : "scale-100 opacity-60 group-hover:opacity-100"
                  }`}
                >
                  {ratio.icon}
                </div>
                <span
                  className={`text-[10px] -mt-1 font-black tracking-widest uppercase relative z-10 transition-colors ${
                    isActive
                      ? "text-cyan-300"
                      : "text-zinc-600 group-hover:text-zinc-400"
                  }`}
                >
                  {ratio.label}
                </span>
                {isActive && (
                  <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* 2. DURATION SECTION */}
      {supportsDuration && (
        <div className="space-y-3">
          <label className="text-[10px] font-bold text-zinc-300 uppercase tracking-widest">
            {t("durations_label", { seconds: duration })}
          </label>
          <div className="flex mt-2 flex-wrap gap-2">
            {currentModel.durations.map((d: number) => (
              <button
                key={d}
                type="button"
                onClick={() => setDuration(d)}
                className={`px-3 py-2 rounded-lg cursor-pointer text-xs font-bold border transition-all duration-200 min-w-[45px] ${
                  duration === d
                    ? "bg-white text-black"
                    : "bg-zinc-900 text-zinc-300 border-white/15 hover:border-cyan-300/30 hover:text-zinc-300"
                }`}
              >
                {d}s
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 3. RESOLUTION SELECTOR */}
      {supportsResolution && (
        <ResolutionSelector
          resolution={resolution}
          setResolution={setResolution}
          activeResConfig={activeResConfig}
        />
      )}

      {/* 4. STYLE SELECTOR */}
      {supportsStyle && (
        <SelectorStyle
          selectedStyle={selectedStyle}
          setSelectedStyle={setSelectedStyle}
          currentModel={currentModel}
        />
      )}

      {/* 5. BGM SELECTOR */}
      {supportsBGM && <SelectorBGM bgm={bgm} setBgm={setBgm} />}

      {supportsBGM && bgm && isVideoGeneration && (
        <div className="space-y-4">
          <div
            ref={toggleSectionRef}
            className="flex items-center justify-between p-3 rounded-xl bg-zinc-900/20 border border-white/5"
          >
            <div className="flex items-center gap-2">
              <Mic
                size={14}
                className={voiceEnabled ? "text-purple-400" : "text-zinc-300"}
              />
              <span className="text-[11px] font-bold uppercase text-zinc-200">
                {t("ai_voice")}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setVoiceEnabled(!voiceEnabled)}
              className={`w-10 h-5 rounded-full relative transition-colors ${
                voiceEnabled ? "bg-purple-600" : "bg-zinc-700"
              }`}
            >
              <motion.div
                animate={{ x: voiceEnabled ? 22 : 2 }}
                className="absolute top-1 w-3 h-3 bg-white rounded-full"
              />
            </button>
          </div>

          <AnimatePresence>
            {voiceEnabled && (
              <motion.button
                ref={voiceButtonRef}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                type="button"
                onClick={openVoiceModal}
                className="w-full p-3 rounded-xl border border-purple-500/30 bg-purple-500/5 flex items-center justify-between"
              >
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-zinc-200">
                    {selectedVoiceName}
                  </span>
                </div>
                <span className="text-[9px] font-bold text-purple-400 uppercase">
                  {t("change_action")}
                </span>
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      )}

      {supportsMimicAudio && (
        <div className="space-y-3">
          <label className="text-[10px] font-bold text-zinc-300 uppercase tracking-widest">
            {t("original_audio", { defaultMessage: "Audio settings" })}
          </label>

          <button
            type="button"
            onClick={() => setBgm(!bgm)}
            className={`w-full p-3 cursor-pointer rounded-xl mt-2 border transition-all flex items-center justify-between ${
              bgm
                ? "bg-cyan-500/10 border-cyan-500/50"
                : "bg-zinc-900/40 border-white/10 hover:bg-zinc-900/60"
            }`}
          >
            <div className="flex items-center gap-3">
              <div
                className={`p-2 rounded-full ${
                  bgm
                    ? "bg-cyan-500/20 text-cyan-400"
                    : "bg-zinc-800 text-zinc-400"
                }`}
              >
                {bgm ? <Volume2 size={16} /> : <VolumeX size={16} />}
              </div>
              <div className="text-left">
                <p
                  className={`text-xs font-bold ${
                    bgm ? "text-cyan-100" : "text-zinc-300"
                  }`}
                >
                  {bgm ? "Keep original audio" : "Mute audio"}
                </p>
                <p className="text-[10px] text-zinc-500 mt-0.5">
                  {bgm
                    ? "Output video will keep audio from the source video"
                    : "Output video will be silent"}
                </p>
              </div>
            </div>

            {/* Toggle Switch UI */}
            <div
              className={`w-10 h-5 rounded-full relative transition-colors ${
                bgm ? "bg-cyan-600" : "bg-zinc-700"
              }`}
            >
              <motion.div
                animate={{ x: bgm ? 22 : 2 }}
                className="absolute top-1 w-3 h-3 bg-white rounded-full shadow-sm"
              />
            </div>
          </button>
        </div>
      )}
    </section>
  );
}
