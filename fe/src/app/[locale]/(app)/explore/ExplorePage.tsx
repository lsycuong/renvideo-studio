"use client";

import { useState, useMemo } from "react";
import VideoCard from "../home/VideoCard";
import { useMasonry } from "../home/useMasonry";
import { motion, AnimatePresence } from "framer-motion";

// --- IMPORT CONSTANTS ---
import { CATEGORIES_DATA } from "../constants/videos-home";

const ExplorePage = () => {
  const [filter, setFilter] = useState("all");

  // 1. Logic lấy toàn bộ video từ tất cả các category
  const allVideos = useMemo(() => {
    return CATEGORIES_DATA.reduce((acc: any[], category) => {
      return [...acc, ...category.videos];
    }, []);
  }, []);

  // 2. Logic lọc video dựa trên tab đang chọn
  const filteredVideos = useMemo(() => {
    if (filter === "all") return allVideos;
    const category = CATEGORIES_DATA.find((cat) => cat.id === filter);
    return category ? category.videos : [];
  }, [filter, allVideos]);

  // 3. Sử dụng Masonry layout cho danh sách video đã lọc
  const columns = useMasonry(filteredVideos);

  const filterTabs = [
    { id: "all", label: "All" },
    { id: "dancing", label: "Dancing" },
    { id: "viral", label: "Viral" },
    { id: "newyear", label: "New Year" },
    { id: "art", label: "Art" },
  ];

  return (
    <div className="min-h-screen px-4 md:px-8 w-full pb-20 bg-[var(--bgHome)] font-sans pt-10">
      <div className="max-w-[1600px] mx-auto space-y-10">
        {/* --- THANH LỌC (FILTER BAR) --- */}
        <div className="flex flex-col items-center justify-center space-y-6">
          <h1 className="text-white text-3xl md:text-5xl font-black uppercase text-center">
            Explore All Creations
          </h1>

          <div className="flex gap-2 p-1.5 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl overflow-x-auto scrollbar-hide max-w-full">
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id)}
                className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all whitespace-nowrap ${
                  filter === tab.id
                    ? "bg-white text-black shadow-[0_0_20px_rgba(255,255,255,0.3)] scale-105"
                    : "text-zinc-500 hover:text-white hover:bg-white/5"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* --- GRID HIỂN THỊ VIDEO --- */}
        <div className="relative min-h-[600px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={filter} // Tạo animation reset mỗi khi đổi filter
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="flex gap-4 items-start w-full"
            >
              {columns.map((columnData, columnIndex) => (
                <div
                  key={columnIndex}
                  className="flex-1 flex flex-col gap-4 min-w-0"
                >
                  {columnData.map((video: any) => (
                    <VideoCard key={video.id} video={video} />
                  ))}
                </div>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Fallback khi không có video */}
          {filteredVideos.length === 0 && (
            <div className="flex flex-col items-center justify-center py-40">
              <p className="text-zinc-500 font-bold uppercase tracking-widest">
                No videos found in this category
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ExplorePage;
