"use client";

import React from "react";
import { motion } from "framer-motion";
import { Clapperboard, Image as ImageIcon } from "lucide-react";

const TABS = [
  {
    id: "video",
    label: "AI Video",
    icon: Clapperboard,
    color: "from-cyan-600/20 to-violet-600/20",
    border: "border-cyan-500/50",
    glow: "shadow-[inset_0_0_15px_rgba(6,182,212,0.2)]",
    text: "text-cyan-400",
    dot: "bg-cyan-400 shadow-[0_0_8px_#22d3ee]",
  },
  {
    id: "image",
    label: "AI Image",
    icon: ImageIcon,
    color: "from-emerald-600/20 to-green-600/20",
    border: "border-emerald-500/50",
    glow: "shadow-[inset_0_0_15px_rgba(16,185,129,0.2)]",
    text: "text-emerald-400",
    dot: "bg-emerald-400 shadow-[0_0_8px_#34d399]",
  },
];

interface TabSelectorProps {
  activeTab: "video" | "image";
  handleTabChange: (tab: "video" | "image") => void;
}

export const TabSelector: React.FC<TabSelectorProps> = ({
  activeTab,
  handleTabChange,
}) => {
  return (
    <div className="flex items-center p-1 bg-[#16161a] border-t border-l border-r border-white/10 rounded-t-2xl backdrop-blur-xl shadow-[-10px_-10px_30px_rgba(0,0,0,0.3)]">
      {TABS.map((tab) => {
        const isSelected = activeTab === tab.id;
        const Icon = tab.icon;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => handleTabChange(tab.id as any)}
            className={`relative flex cursor-pointer items-center gap-2.5 px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-500 ${
              isSelected ? "text-white" : "text-gray-500 hover:text-gray-300"
            }`}
          >
            {isSelected && (
              <motion.div
                layoutId="activeTab"
                className={`absolute inset-0 bg-gradient-to-r ${tab.color} border ${tab.border} rounded-xl -z-10 ${tab.glow}`}
                transition={{
                  type: "spring",
                  bounce: 0.2,
                  duration: 0.6,
                }}
              />
            )}

            <Icon
              size={14}
              className={`transition-colors duration-500 ${isSelected ? tab.text : "opacity-40"}`}
            />

            <span className="relative z-10">{tab.label}</span>

            {isSelected && (
              <motion.div
                layoutId="indicator"
                className={`absolute -bottom-[5px] left-1/2 -translate-x-1/2 w-1 h-1 rounded-full transition-all duration-500 ${tab.dot}`}
              />
            )}
          </button>
        );
      })}
    </div>
  );
};
