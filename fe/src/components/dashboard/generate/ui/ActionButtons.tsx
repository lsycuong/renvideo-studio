"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUp, Loader2 } from "lucide-react";

interface ActionButtonsProps {
  totalCredits: number;
  isLoading: boolean;
  onStartGeneration: (e: React.MouseEvent) => void;
  disabled: boolean;
}

export const ActionButtons: React.FC<ActionButtonsProps> = ({
  totalCredits,
  isLoading,
  onStartGeneration,
  disabled,
}) => {
  return (
    <div className="flex items-center gap-6">
      <div className="flex flex-col items-end">
        <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">
          Available
        </span>
        <span className="text-sm font-black text-white bg-clip-text text-transparent bg-gradient-to-r from-gray-100 to-gray-400">
          {totalCredits} Credits
        </span>
      </div>
      <motion.button
        whileHover={{
          boxShadow: "0 0 15px rgba(255,255,255,0.2)",
        }}
        whileTap={{ scale: 0.95 }}
        type="button"
        onClick={onStartGeneration}
        disabled={disabled}
        className={`w-10 h-10 rounded-full flex items-center justify-center transition-all shadow-2xl relative overflow-hidden group/btn ${
          disabled
            ? "bg-white/5 text-gray-600 cursor-not-allowed border border-white/5"
            : "bg-white text-black cursor-pointer border-none"
        }`}
      >
        {isLoading ? (
          <Loader2 size={24} className="animate-spin" />
        ) : (
          <ArrowUp size={28} />
        )}
      </motion.button>
    </div>
  );
};
