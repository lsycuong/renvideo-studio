"use client";

import { useState, useRef, useEffect, useMemo } from "react";
import {
  Video,
  History,
  Lightbulb,
  ChevronDown,
  ArrowDown,
  Filter,
  Loader2,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { authFetch } from "@/services/authFetch";
import { useAuthStore } from "@/stores/authStore";
import { useFormStore } from "@/stores/formStore";
import HistoryItem from "./historyItem";
import { HistoryVideo } from "@/types";

export default function HistoryGenVideo() {
  const isProcessing = useFormStore((state) => state.isProcessing);
  const setIsProcessing = useFormStore((state) => state.setIsProcessing);
  const user = useAuthStore((state) => state.user);
  const [filter, setFilter] = useState("All");
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [showScrollButton, setShowScrollButton] = useState(false);
  const [fetchedHistory, setFetchedHistory] = useState<HistoryVideo[]>([]);
  const [isLoadingHistory, setIsLoadingHistory] = useState(true);

  // [NEW] Khởi tạo lại trạng thái xử lý khi mount để tránh lag từ persisted state cũ
  useEffect(() => {
    setIsProcessing(false);
  }, [setIsProcessing]);

  const API_BASE = process.env.NEXT_PUBLIC_URL_BACKEND;

  // --- SCROLL LOGIC ---
  const scrollRef = useRef<HTMLDivElement>(null);
  const handleScroll = () => {
    if (scrollRef.current) {
      const { scrollTop, scrollHeight, clientHeight } = scrollRef.current;
      const distanceFromBottom = scrollHeight - scrollTop - clientHeight;
      setShowScrollButton(distanceFromBottom > 700);
    }
  };

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (scrollContainer) {
      scrollContainer.addEventListener("scroll", handleScroll);
      handleScroll();
    }
    return () => scrollContainer?.removeEventListener("scroll", handleScroll);
  }, [fetchedHistory]);

  const scrollToBottom = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  };

  // --- FETCH DATA ---
  useEffect(() => {
    const fetchHistory = async () => {
      if (!user) {
        setFetchedHistory([]);
        setIsLoadingHistory(false);
        return;
      }
      try {
        setIsLoadingHistory(true);
        const res = await authFetch("/generate/tasks/history");
        const data = await res.json();
        if (Array.isArray(data)) {
          const mappedData: HistoryVideo[] = data.map((task: any) => {
            const isVideo = !!task.video_url || task.type === "video";
            const type =
              task.type === "image" ||
              (!task.video_url && task.image_url) ||
              task.generate?.includes("image")
                ? "image"
                : "video";
            let rawUrl = isVideo ? task.video_url : task.image_url;
            let finalUrl =
              rawUrl && !rawUrl.startsWith("http")
                ? `${API_BASE}${rawUrl.startsWith("/") ? "" : "/"}${rawUrl}`
                : rawUrl;
            let coverUrl =
              task.cover_url && !task.cover_url.startsWith("http")
                ? `${API_BASE}${task.cover_url}`
                : task.cover_url;

            return {
              id: task.id,
              task_id: task.task_id,
              url: finalUrl,
              cover_url: coverUrl,
              model: task.model,
              prompt: task.prompt,
              generate: task.generate,
              duration: type === "video" ? String(task.duration || "4s") : "",
              size: task.resolution || "HD",
              type: type,
              status: task.status,
              createdAt: new Date(task.created_at).getTime(),
            };
          });
          setFetchedHistory(mappedData);
        }
      } catch (error) {
        console.error("Failed to fetch history:", error);
      } finally {
        setIsLoadingHistory(false);
      }
    };
    fetchHistory();
  }, [user, API_BASE, isProcessing]);

  // POLLING LOGIC
  useEffect(() => {
    const pendingTasks = fetchedHistory.filter(
      (item) => !item.url && !["failed", "error", "cancelled"].includes(item.status || ""),
    );
    if (pendingTasks.length === 0) return;

    const pollInterval = setInterval(async () => {
      let hasUpdates = false;
      const updatedHistory = await Promise.all(
        fetchedHistory.map(async (item) => {
          if (!item.url && !["failed", "error", "cancelled"].includes(item.status || "") && item.task_id) {
            try {
              const res = await authFetch(`/generate/tasks/status/${item.task_id}`);
              const data = await res.json();
              if (data.status === "success" && data.result_url) {
                hasUpdates = true;
                let rawUrl = data.result_url;
                let finalUrl =
                  rawUrl && !rawUrl.startsWith("http")
                    ? `${API_BASE}${rawUrl.startsWith("/") ? "" : "/"}${rawUrl}`
                    : rawUrl;
                return { ...item, status: "success", url: finalUrl };
              } else if (["failed", "error", "cancelled"].includes(data.status)) {
                hasUpdates = true;
                return { ...item, status: data.status };
              }
            } catch (e) {
              console.error("Polling error", e);
            }
          }
          return item;
        }),
      );

      if (hasUpdates) setFetchedHistory(updatedHistory);
    }, 5000);

    return () => clearInterval(pollInterval);
  }, [fetchedHistory, API_BASE]);

  // --- MEMOIZED & SORTED ITEMS ---
  const displayedItems = useMemo(() => {
    let items = [...fetchedHistory];
    if (filter !== "All") {
      if (filter === "Video") items = items.filter((i) => i.type === "video");
      if (filter === "Image") items = items.filter((i) => i.type === "image");
    }
    const uniqueMap = new Map();
    items.forEach((item) => {
      if (!uniqueMap.has(item.id)) uniqueMap.set(item.id, item);
    });
    return (Array.from(uniqueMap.values()) as HistoryVideo[]).sort(
      (a, b) => a.createdAt - b.createdAt,
    );
  }, [fetchedHistory, filter]);

  // Auto scroll to bottom
  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer || isLoadingHistory) return;
    scrollContainer.scrollTo({
      top: scrollContainer.scrollHeight,
      behavior: "instant",
    });
  }, [displayedItems.length, isLoadingHistory]);

  const shouldShowProcessing = useMemo(() => {
    if (!isProcessing) return false;
    if (isLoadingHistory && fetchedHistory.length === 0) return false;
    if (fetchedHistory.length > 0) {
      const lastItem = [...fetchedHistory].sort((a, b) => b.createdAt - a.createdAt)[0];
      const now = Date.now();
      if (now - lastItem.createdAt < 8000) return false;
    }
    return true;
  }, [isProcessing, fetchedHistory, isLoadingHistory]);

  return (
    <div className="flex flex-col h-full bg-[var(--surface)] rounded-2xl border border-white/5 overflow-hidden shadow-2xl relative" role="region" aria-label="Generation History">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between px-4 py-3 md:px-6 md:py-4 bg-[var(--background)] border-b border-white/5 gap-3">
        <div className="flex items-center gap-1 p-1 bg-black/40 rounded-xl self-start">
          <button className="flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 rounded-lg bg-white text-black text-xs md:text-sm font-bold transition-all whitespace-nowrap" aria-label="View history items">
            <History size={14} aria-hidden="true" /> <span>History</span>
          </button>
          <button className="flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 rounded-lg text-zinc-300 hover:text-white text-xs md:text-sm font-bold transition-all whitespace-nowrap" aria-label="View inspirations">
            <Lightbulb size={14} aria-hidden="true" /> <span>Inspirations</span>
          </button>
        </div>

        <div className="relative z-20">
          <button
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-xs md:text-sm font-medium transition-all ${
              isFilterOpen ? "bg-zinc-800 border-white/20 text-white" : "bg-zinc-900 border-white/10 text-zinc-400"
            }`}
            aria-label={`Filter by ${filter}`}
            aria-expanded={isFilterOpen}
            aria-haspopup="listbox"
          >
            <Filter size={14} aria-hidden="true" /> <span>{filter}</span>{" "}
            <ChevronDown
              size={12}
              className={`transition-transform ${isFilterOpen ? "rotate-180" : ""}`}
              aria-hidden="true"
            />
          </button>
          <AnimatePresence>
            {isFilterOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute right-0 top-full mt-2 w-32 border border-white/10 rounded-xl shadow-2xl z-50 p-1 bg-black/90 backdrop-blur-xl"
                role="listbox"
              >
                {["All", "Video", "Image"].map((opt) => (
                  <button
                    key={opt}
                    role="option"
                    aria-selected={filter === opt}
                    onClick={() => {
                      setFilter(opt);
                      setIsFilterOpen(false);
                    }}
                    className="w-full text-left px-3 py-2 text-xs text-zinc-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                  >
                    {opt}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* CONTENT LIST */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto custom-scrollbar p-4 md:p-6 space-y-6 md:space-y-8 relative bg-black/20"
      >
        {isLoadingHistory && displayedItems.length === 0 && (
          <div className="flex justify-center items-center py-10">
            <Loader2 className="w-8 h-8 text-zinc-300 animate-spin" aria-hidden="true" />
          </div>
        )}

        {!isLoadingHistory && displayedItems.length === 0 && !isProcessing && (
          <div className="h-full flex flex-col items-center justify-center text-zinc-300 opacity-20">
            <Video size={60} strokeWidth={1} aria-hidden="true" />
            <p className="mt-4 text-lg md:text-xl font-medium">No generations yet</p>
          </div>
        )}

        {displayedItems.map((item) => (
          <HistoryItem key={item.id} item={item} />
        ))}

        {/* LOADING AREA */}
        <AnimatePresence>
          {shouldShowProcessing && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="w-full max-w-4xl mx-auto p-8 md:p-12 bg-zinc-900/20 rounded-2xl border border-dashed border-cyan-500/30 flex flex-col items-center justify-center space-y-4 animate-pulse mt-6"
            >
              <div className="w-8 h-8 md:w-10 md:h-10 border-4 border-cyan-500/10 border-t-cyan-500 rounded-full animate-spin" aria-hidden="true"></div>
              <div className="text-center">
                <p className="font-bold text-sm md:text-lg text-cyan-400">Crafting your vision...</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* SCROLL TO BOTTOM BUTTON */}
      <AnimatePresence>
        {showScrollButton && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            onClick={scrollToBottom}
            className="absolute cursor-pointer bottom-5 right-4 md:bottom-6 md:right-6 p-2.5 md:p-3 rounded-full bg-cyan-600 text-white shadow-2xl hover:bg-cyan-500 active:scale-95 transition-all z-[40] border-1 border-gray-400"
            aria-label="Scroll to newest items"
          >
            <ArrowDown size={20} strokeWidth={3} aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
