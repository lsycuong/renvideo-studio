"use client";

import React from "react";
import { motion } from "framer-motion";
import { RotateCcw } from "lucide-react";
import { SuggestionTag } from "./ui/SuggestionTag";

const SUGGESTIONS = [
  {
    label: "Futuristic city in rain",
    text: "A futuristic city in rain, cyberpunk style, neon lights, 8k cinematic",
  },
  {
    label: "Dragon flying over mountains",
    text: "A majestic dragon flying over snowy mountains at sunset, 4k ultra realistic",
  },
  {
    label: "Underwater coral reef",
    text: "A vibrant underwater coral reef with tropical fish and sunlight filtering through",
  },
];

interface SuggestionsProps {
  setPrompt: (v: string) => void;
}

export const Suggestions: React.FC<SuggestionsProps> = ({ setPrompt }) => {
  return (
    <div className="mt-6 flex items-center gap-3 overflow-x-auto pb-4 scrollbar-hide px-2">
      <motion.button
        whileHover={{ scale: 1, rotate: 360 }}
        whileTap={{ scale: 0.9 }}
        type="button"
        onClick={() => setPrompt("")}
        className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-all shrink-0"
      >
        <RotateCcw size={18} />
      </motion.button>
      {SUGGESTIONS.map((item, index) => (
        <SuggestionTag
          key={index}
          text={item.label}
          onClick={() => setPrompt(item.text)}
        />
      ))}
    </div>
  );
};
