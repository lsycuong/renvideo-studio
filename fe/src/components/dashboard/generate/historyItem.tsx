"use client";

import React, { useRef, useState, useEffect } from "react";
import { Download, Play, Loader2, X, Sparkles, Video, Image as ImageIcon, Maximize2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslations } from "next-intl";

interface HistoryItemProps {
  item: any;
}

const ExpandablePrompt = React.memo(({ text }: { text: string }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  if (!text) return null;
  
  return (
    <div className="flex flex-col items-start w-full">
      <p
        className={`text-sm ml-1 md:text-base text-zinc-200 font-medium leading-relaxed transition-all ${
          !isExpanded ? "line-clamp-1" : ""
        }`}
      >
        "{text}"
      </p>
      {text.length > 60 && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            setIsExpanded(!isExpanded);
          }}
          className="ml-1 mt-1 text-[11px] cursor-pointer font-bold text-cyan-400 hover:text-cyan-300 transition-colors underline tracking-wider"
          aria-expanded={isExpanded}
        >
          {isExpanded ? "Show less" : "Show more"}
        </button>
      )}
    </div>
  );
});

ExpandablePrompt.displayName = "ExpandablePrompt";

const HistoryItem = React.memo(({ item }: HistoryItemProps) => {
  const t = useTranslations("studio.generate.history");
  const videoRef = useRef<HTMLVideoElement>(null);

  const [isPaused, setIsPaused] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const togglePlay = () => {
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play();
        setIsPaused(false);
      } else {
        videoRef.current.pause();
        setIsPaused(true);
      }
    }
  };

  const isFailed = ["failed", "error", "cancelled"].includes(item.status || "");
  const isPending = ["pending", "processing", "starting", "queued"].includes(item.status || "");

  return (
    <div className="w-full max-w-4xl mx-auto bg-zinc-900/40 rounded-2xl border border-white/5 overflow-hidden group hover:border-white/10 transition-all shadow-lg flex flex-col">
      {/* 1. HEADER SECTION (Prompt & Status) */}
      <div className="p-4 bg-[var(--surface)]/80 border-b rounded-t-2xl border-white/5 backdrop-blur-sm">
        <div className="flex items-start gap-3">
          <div className="space-y-2 w-full">
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <div className="p-2 bg-purple-500/10 w-8 rounded-lg shrink-0 flex items-center justify-center">
                <Sparkles size={16} className="text-purple-400" aria-hidden="true" />
              </div>
              
              {item.model && (
                <div className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-zinc-800 border border-white/5 text-[10px] md:text-xs text-zinc-400 font-mono">
                  <span className="uppercase text-cyan-400 font-bold">
                    {item.model}
                  </span>
                </div>
              )}

              <div
                className={`flex items-center gap-1 px-2 py-1 rounded-md border border-white/5 text-[10px] font-bold uppercase ${
                  item.type === "video" ? "bg-cyan-500/10 text-cyan-300" : "bg-pink-500/10 text-pink-300"
                }`}
              >
                {item.type === "video" ? <Video size={10} aria-hidden="true" /> : <ImageIcon size={10} aria-hidden="true" />}
                <span>{item.type}</span>
              </div>

              {item.status && item.status !== "success" && (
                <div
                  className={`flex items-center gap-1 px-2 py-1 rounded-md border border-white/5 text-[10px] font-bold uppercase ${
                    isPending ? "bg-yellow-500/10 text-yellow-300" : "bg-red-500/10 text-red-300"
                  }`}
                >
                  {isPending && <Loader2 size={10} className="animate-spin" aria-hidden="true" />}
                  <span>{item.status}</span>
                </div>
              )}
            </div>
            
            <ExpandablePrompt text={item.prompt || ""} />
          </div>
        </div>
      </div>

      {/* 2. MEDIA SECTION */}
      <div className="relative aspect-video bg-black/50 overflow-hidden flex items-center justify-center group/media">
        {!item.url ? (
          <div className="flex flex-col items-center gap-3">
            {isFailed ? (
              <>
                <X size={40} className="text-red-500/50" aria-hidden="true" />
                <span className="text-xs font-bold text-red-400/50 uppercase tracking-widest">
                  Generation Failed
                </span>
              </>
            ) : (
              <>
                <Loader2 size={40} className="text-cyan-500/20 animate-spin" aria-hidden="true" />
                <span className="text-xs font-bold text-zinc-500 uppercase tracking-widest animate-pulse">
                  {item.status || "Initializing"}...
                </span>
              </>
            )}
          </div>
        ) : item.type === "video" ? (
          <>
            <video
              ref={videoRef}
              src={item.url}
              poster={item.cover_url}
              className="w-full h-full object-contain cursor-pointer"
              controls={!isPaused}
              preload="metadata"
              playsInline
              onPlay={() => setIsPaused(false)}
              onPause={() => setIsPaused(true)}
              onClick={togglePlay}
              aria-label={item.prompt || "Generated video"}
            />

            <AnimatePresence>
              {isPaused && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.2 }}
                  onClick={togglePlay}
                  className="absolute inset-0 flex items-center justify-center bg-black/20 cursor-pointer z-10"
                >
                  <button
                    className="w-12 h-12 md:w-14 md:h-14 flex items-center justify-center rounded-full bg-white/90 text-black shadow-[0_0_30px_rgba(255,255,255,0.3)] backdrop-blur-sm transition-transform group-hover/media:scale-110"
                    aria-label="Play video"
                  >
                    <Play size={24} fill="black" className="ml-1" aria-hidden="true" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </>
        ) : (
          <div className="w-full h-full relative group/image">
            <img
              src={item.url}
              alt={item.prompt || "Generated image"}
              className="w-full h-full object-contain"
              loading="lazy"
            />
            <div className="absolute top-2 right-2 p-2 bg-black/50 backdrop-blur-md rounded-lg opacity-0 group-hover/image:opacity-100 transition-opacity">
              <Maximize2 size={16} className="text-white" aria-hidden="true" />
            </div>
          </div>
        )}
      </div>

      {/* 3. FOOTER SECTION (Actions & Metadata) */}
      <div className="p-3 flex items-center justify-between border-t border-white/5 bg-[var(--surface)]">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 text-[12px] text-zinc-300">
            <span className="font-medium bg-zinc-800 px-1.5 py-0.5 rounded text-zinc-300 border border-white/5">
              {item.size || "HD"}
            </span>
            {item.type === "video" && item.duration && (
              <>
                <span className="w-1 h-1 rounded-full bg-zinc-700" aria-hidden="true" />
                <span>{item.duration}s</span>
              </>
            )}
            <span className="w-1 h-1 rounded-full bg-zinc-700" aria-hidden="true" />
            <span className="text-zinc-500">
              {mounted ? new Date(item.createdAt).toLocaleDateString() : ""}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {item.url ? (
            <a
              href={item.url}
              download={item.type === "video" ? `video-${item.id}.mp4` : `image-${item.id}.jpg`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white text-xs font-bold transition-all border border-white/5"
              aria-label="Download result"
            >
              <Download size={14} aria-hidden="true" />
              <span className="hidden sm:inline">{t("download")}</span>
            </a>
          ) : (
            <button
              disabled
              className="flex items-center gap-2 px-3 py-2 rounded-xl bg-zinc-900 text-zinc-600 text-xs font-bold border border-white/5 cursor-not-allowed"
            >
              <Download size={14} aria-hidden="true" />
              <span className="hidden sm:inline">{t("download")}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
});

HistoryItem.displayName = "HistoryItem";

export default HistoryItem;
