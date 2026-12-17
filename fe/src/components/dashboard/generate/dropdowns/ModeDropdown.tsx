"use client";

import React from "react";
import { Layers, Repeat } from "lucide-react";

const GENERATION_MODES = [
  {
    id: "standard",
    label: "Text/Image to Video",
    icon: <Layers size={14} />,
    description: "Text or Single Image to Video",
  },
  {
    id: "reference",
    label: "Reference to Video",
    icon: <Repeat size={14} />,
    description: "Multi-view Generation (Up to 3 images)",
  },
];

interface ModeDropdownProps {
  generationMode: string;
  handleModeChange: (mode: "standard" | "reference") => void;
  onClose: () => void;
}

export const ModeDropdownContent: React.FC<ModeDropdownProps> = ({
  generationMode,
  handleModeChange,
  onClose,
}) => {
  return (
    <>
      {GENERATION_MODES.map((mode) => (
        <button
          key={mode.id}
          type="button"
          onClick={() => {
            handleModeChange(mode.id as any);
            onClose();
          }}
          className={`w-full cursor-pointer text-left px-4 py-3 rounded-xl hover:bg-white/10 flex items-start gap-3 transition-all ${
            generationMode === mode.id ? "bg-cyan-600/20 text-cyan-400" : "text-gray-400"
          }`}
        >
          <div className="mt-1">{mode.icon}</div>
          <div className="flex flex-col">
            <span className="text-sm font-bold">{mode.label}</span>
            <span className="text-[11px] opacity-60 leading-tight">
              {mode.description}
            </span>
          </div>
        </button>
      ))}
    </>
  );
};
