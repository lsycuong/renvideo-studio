"use client";

import React from "react";
import { ASPECT_LIST } from "@/constants/aspect";

interface RatioDropdownProps {
  selectedRatio: string;
  setSelectedRatio: (r: string) => void;
  onClose: () => void;
}

export const RatioDropdownContent: React.FC<RatioDropdownProps> = ({
  selectedRatio,
  setSelectedRatio,
  onClose,
}) => {
  return (
    <div className="grid grid-cols-2 gap-2 p-2">
      {ASPECT_LIST.map((ratio) => (
        <button
          key={ratio.value}
          type="button"
          onClick={() => {
            setSelectedRatio(ratio.value);
            onClose();
          }}
          className={`flex flex-col cursor-pointer items-center p-3 rounded-xl border transition-all ${
            selectedRatio === ratio.value
              ? "bg-blue-600/30 border-blue-500 text-blue-400"
              : "border-white/10 text-gray-400 hover:bg-white/5"
          }`}
        >
          <div className="scale-75 mb-1">{ratio.icon}</div>
          <span className="text-[10px] font-bold">{ratio.value}</span>
        </button>
      ))}
    </div>
  );
};
