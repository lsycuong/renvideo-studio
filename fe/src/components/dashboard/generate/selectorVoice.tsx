import { useState, useEffect } from "react";
import { Mic, X, Check, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { authFetch } from "@/services/authFetch";
import { useAuthStore } from "@/stores/authStore";
import { useTranslations } from "next-intl";

export default function SelectorVoice() {
  const t = useTranslations("studio.generate");
  const isOpen = useAuthStore((state) => state.showVoiceModal);
  const onClose = useAuthStore((state) => state.closeVoiceModal);
  const selectedVoiceId = useAuthStore((state) => state.selectedVoiceId);
  const setVoice = useAuthStore((state) => state.setVoice);
  const [voices, setVoices] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchVoices = async () => {
    if (voices.length > 0) return;
    setIsLoading(true);
    try {
      const res = await authFetch(`/generate/video/get-voice?model=vidu`);
      const data = await res.json();
      if (data?.system_voice) setVoices(data.system_voice);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) fetchVoices();
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="relative w-full max-w-lg bg-[var(--background)] border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh]"
          >
            <div className="flex items-center justify-between p-4 border-b border-white/5 bg-[var(--background)]">
              <h3 className="text-sm font-bold text-zinc-100 flex items-center gap-2">
                <Mic size={16} className="text-purple-500" />{" "}
                {t("library_voice")}
              </h3>
              <X
                className="cursor-pointer text-zinc-300 hover:text-white"
                onClick={onClose}
              />
            </div>

            <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
              {isLoading ? (
                <div className="flex justify-center py-10">
                  <Loader2 className="animate-spin text-purple-500" />
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-2">
                  {voices.map((voice: any) => (
                    <button
                      key={voice.voice_id}
                      onClick={() => {
                        setVoice(voice.voice_id, voice.voice_name);
                        onClose();
                      }}
                      className={`w-full p-3 rounded-xl border flex items-center justify-between transition-all ${
                        selectedVoiceId === voice.voice_id
                          ? "bg-purple-500/10 border-purple-500/50"
                          : "bg-zinc-900 border-white/5 hover:bg-zinc-800"
                      }`}
                    >
                      <span className="text-xs font-bold text-zinc-200">
                        {voice.voice_name}
                      </span>
                      {selectedVoiceId === voice.voice_id && (
                        <Check size={14} className="text-purple-400" />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
