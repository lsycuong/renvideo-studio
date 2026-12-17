"use client";

import React from "react";
import { motion } from "framer-motion";

interface StickyCategoryNavProps {
  show: boolean;
  categories: any[];
  activeCategory: string;
  scrollToSection: (id: string) => void;
  topOffset: number;
}

export const StickyCategoryNav: React.FC<StickyCategoryNavProps> = ({
  show,
  categories,
  activeCategory,
  scrollToSection,
  topOffset,
}) => {
  if (!show) return null;

  return (
    <motion.div
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      exit={{ y: -100 }}
      style={{ top: `${topOffset}px` }}
      className="fixed left-0 right-0 z-[9999] h-16 bg-[#0a0a0a]/80 backdrop-blur-3xl border-b border-white/5 flex items-center justify-center px-8 shadow-2xl"
    >
      <div className="flex gap-3 overflow-x-auto scrollbar-hide py-2 max-w-full">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => scrollToSection(cat.id)}
            className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border shrink-0 ${
              activeCategory === cat.id
                ? "bg-white text-black border-white"
                : "text-zinc-500 border-white/5 bg-white/5"
            }`}
          >
            {cat.title}
          </button>
        ))}
      </div>
    </motion.div>
  );
};
