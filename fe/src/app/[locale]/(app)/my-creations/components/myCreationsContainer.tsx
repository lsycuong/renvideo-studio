"use client";

import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutGrid,
  List,
  Filter,
  Search,
  Loader2,
  Video,
  Sparkles,
  ChevronDown,
} from "lucide-react";
import { authFetch } from "@/services/authFetch";
import { useAuthStore } from "@/stores/authStore";
import HistoryItem from "@/components/dashboard/generate/historyItem";
import { HistoryVideo } from "@/types";

export default function MyCreationsContainer() {
  const user = useAuthStore((state) => state.user);
  const API_BASE = process.env.NEXT_PUBLIC_URL_BACKEND;

  // States
  const [creations, setCreations] = useState<HistoryVideo[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filter, setFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Fetch Data
  useEffect(() => {
    const fetchCreations = async () => {
      if (!user) return;
      try {
        setIsLoading(true);
        const res = await authFetch("/generate/tasks/history");
        const data = await res.json();

        if (Array.isArray(data)) {
          const mappedData: HistoryVideo[] = data.map((task: any) => {
            let finalUrl = task.video_url;
            if (finalUrl && !finalUrl.startsWith("http")) {
              finalUrl = `${API_BASE}${
                finalUrl.startsWith("/") ? "" : "/"
              }${finalUrl}`;
            }

            return {
              id: task.id,
              task_id: task.task_id,
              url: finalUrl,
              cover_url: task.cover_url
                ? `${API_BASE}${task.cover_url}`
                : undefined,
              model: task.model,
              duration: String(task.duration || "00:05"),
              size: task.resolution || "HD",
              type: "video",
              status: task.status,
              createdAt: new Date(task.created_at).getTime(),
            };
          });
          // Sort mới nhất lên đầu
          setCreations(mappedData.sort((a, b) => b.createdAt - a.createdAt));
        }
      } catch (error) {
        console.error("Failed to fetch creations:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCreations();
  }, [user, API_BASE]);

  // [NEW] POLLING LOGIC for pending tasks
  useEffect(() => {
    const pendingTasks = creations.filter(
      (item) => !item.url && !["failed", "error", "cancelled"].includes(item.status || ""),
    );
    if (pendingTasks.length === 0) return;

    const pollInterval = setInterval(async () => {
      let hasUpdates = false;
      const updatedCreations = await Promise.all(
        creations.map(async (item) => {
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

      if (hasUpdates) setCreations(updatedCreations);
    }, 5000);

    return () => clearInterval(pollInterval);
  }, [creations, API_BASE]);

  // Filter & Search Logic
  const filteredCreations = useMemo(() => {
    return creations.filter((item) => {
      const matchesFilter =
        filter === "All" || item.type.toLowerCase() === filter.toLowerCase();
      const matchesSearch =
        searchQuery === "" ||
        item.model?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        String(item.id).includes(searchQuery);
      return matchesFilter && matchesSearch;
    });
  }, [creations, filter, searchQuery]);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white p-4 md:p-8 pt-20">
      <div className="max-w-[1600px] mx-auto">
        {/* === HEADER === */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-2 w-fit">
                <Sparkles size={12} aria-hidden="true" />
                Personal Gallery
              </span>
            </div>
            <h1 className="text-3xl md:text-4xl font-black tracking-tight text-white">
              My Creations
            </h1>
            <p className="text-zinc-400 mt-2">
              Manage and organize your AI generated masterpieces.
            </p>
          </div>

          {/* Controls Bar */}
          <div className="flex flex-col sm:flex-row items-center gap-3">
            {/* Search */}
            <div className="relative w-full sm:w-64">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-300"
                aria-hidden="true"
              />
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search creations"
                className="w-full bg-zinc-900 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-cyan-500/50 transition-all font-medium"
              />
            </div>

            {/* Filter Dropdown */}
            <div className="relative w-full sm:w-auto z-20">
              <button
                onClick={() => setIsFilterOpen(!isFilterOpen)}
                className="w-full sm:w-auto flex items-center justify-between gap-3 px-4 py-2.5 bg-zinc-900 border border-white/10 rounded-xl text-sm font-bold hover:bg-white/5 transition-all outline-none focus:border-cyan-500/50"
                aria-label={`Filter by ${filter}`}
                aria-expanded={isFilterOpen}
                aria-haspopup="listbox"
              >
                <div className="flex items-center gap-2">
                  <Filter size={16} className="text-zinc-400" aria-hidden="true" />
                  <span>{filter}</span>
                </div>
                <ChevronDown
                  size={14}
                  className={`text-zinc-300 transition-transform ${isFilterOpen ? "rotate-180" : ""}`}
                  aria-hidden="true"
                />
              </button>

              <AnimatePresence>
                {isFilterOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 top-full mt-2 w-48 bg-[#18181b] border border-white/10 rounded-2xl shadow-2xl overflow-hidden z-50 p-1 backdrop-blur-xl"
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
                        className="w-full text-left px-4 py-2.5 text-xs font-bold text-zinc-400 hover:text-white hover:bg-white/5 rounded-xl transition-colors"
                      >
                        {opt}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* View Toggle */}
            <div className="flex items-center p-1 bg-zinc-900 border border-white/10 rounded-xl">
              <button
                onClick={() => setViewMode("grid")}
                aria-label="Grid view"
                aria-pressed={viewMode === "grid"}
                className={`p-1.5 rounded-lg transition-all ${
                  viewMode === "grid" ? "bg-zinc-800 text-white shadow-md" : "text-zinc-500 hover:text-zinc-300"
                }`}
              >
                <LayoutGrid size={18} aria-hidden="true" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                aria-label="List view"
                aria-pressed={viewMode === "list"}
                className={`p-1.5 rounded-lg transition-all ${
                  viewMode === "list" ? "bg-zinc-800 text-white shadow-md" : "text-zinc-500 hover:text-zinc-300"
                }`}
              >
                <List size={18} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* === CONTENT GRID === */}
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-32 space-y-4">
            <div className="relative">
              <Loader2 className="w-12 h-12 text-cyan-500 animate-spin" aria-hidden="true" />
              <div className="absolute inset-0 blur-xl bg-cyan-500/20 rounded-full" />
            </div>
            <p className="text-zinc-400 font-bold uppercase tracking-widest text-xs animate-pulse">
              Loading your gallery...
            </p>
          </div>
        ) : filteredCreations.length > 0 ? (
          <div
            className={`
              ${
                viewMode === "grid"
                  ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                  : "flex flex-col space-y-6 max-w-4xl mx-auto"
              }
            `}
          >
            {filteredCreations.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <HistoryItem item={item} />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-32 text-center border border-dashed border-white/5 rounded-3xl bg-zinc-900/10">
            <div className="w-20 h-20 bg-zinc-800/50 rounded-full flex items-center justify-center mb-6">
              <Video size={32} className="text-zinc-600" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">No creations found</h3>
            <p className="text-zinc-400 max-w-sm mx-auto mb-8 text-sm leading-relaxed">
              It seems you haven't generated any videos yet. Head over to the Studio to create your first masterpiece!
            </p>
            <a
              href="/app"
              className="px-8 py-3 bg-white text-black font-black text-sm uppercase tracking-wider rounded-xl hover:bg-zinc-200 transition-all active:scale-95 shadow-xl"
            >
              Go to Studio
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
