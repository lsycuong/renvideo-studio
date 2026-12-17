"use client";

import React from "react";

interface ResolutionDropdownProps {
  resolution: string;
  setResolution: (r: string) => void;
  activeResConfig: any;
  onClose: () => void;
}

export const ResolutionDropdownContent: React.FC<ResolutionDropdownProps> = ({
  resolution,
  setResolution,
  activeResConfig,
  onClose,
}) => {
  return (
    <div className="flex flex-col gap-1 p-1">
      {activeResConfig?.available.map((res: string) => (
        <button
          key={res}
          type="button"
          onClick={() => {
            setResolution(res);
            onClose();
          }}
          className={`w-full text-left cursor-pointer px-4 py-2 text-xs rounded-lg transition-all ${
            resolution === res
              ? "bg-pink-600/20 text-pink-400"
              : "text-gray-400 hover:bg-white/5 hover:text-white"
          }`}
        >
          {res}
        </button>
      ))}
    </div>
  );
};
