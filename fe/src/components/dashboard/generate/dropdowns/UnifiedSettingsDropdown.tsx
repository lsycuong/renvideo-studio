"use client";

import React from "react";
import { Clock, Monitor, Settings2 } from "lucide-react";
import { ASPECT_LIST } from "@/constants/aspect";

interface UnifiedSettingsDropdownProps {
  duration: number;
  setDuration: (d: number) => void;
  selectedRatio: string;
  setSelectedRatio: (r: string) => void;
  resolution: string;
  setResolution: (r: string) => void;
  currentModel: any;
  activeResConfig: any;
}

export const UnifiedSettingsDropdownContent: React.FC<UnifiedSettingsDropdownProps> = ({
  duration,
  setDuration,
  selectedRatio,
  setSelectedRatio,
  resolution,
  setResolution,
  currentModel,
  activeResConfig,
}) => {
  return (
    <div className="p-3 space-y-5">
      {/* Duration */}
      <div className="space-y-3">
        <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] px-1">
          Duration
        </label>
        <div className="grid grid-cols-2 gap-2">
          {currentModel?.durations?.map((d: number) => (
            <button
              key={d}
              type="button"
              onClick={() => setDuration(d)}
              className={`py-2 cursor-pointer rounded-xl text-xs font-bold border transition-all ${
                duration === d
                  ? "bg-cyan-600 border-cyan-500 shadow-[0_0_15px_rgba(124,58,237,0.4)]"
                  : "bg-white/5 border-white/10 text-gray-400 hover:border-white/20"
              }`}
            >
              {d} sec
            </button>
          ))}
        </div>
      </div>

      {/* Aspect Ratio */}
      <div className="space-y-3">
        <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] px-1">
          Aspect Ratio
        </label>
        <div className="grid grid-cols-3 gap-2">
          {ASPECT_LIST.map((ratio) => (
            <button
              key={ratio.value}
              type="button"
              onClick={() => setSelectedRatio(ratio.value)}
              className={`flex cursor-pointer flex-col items-center py-3 rounded-xl border transition-all ${
                selectedRatio === ratio.value
                  ? "bg-blue-600 border-blue-500 shadow-[0_0_15px_rgba(37,99,235,0.4)]"
                  : "bg-white/5 border-white/10 text-gray-400 hover:border-white/20"
              }`}
            >
              <div className="scale-90 mb-1">{ratio.icon}</div>
              <span className="text-[10px] font-black">{ratio.value}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Resolution */}
      {activeResConfig && (
        <div className="space-y-3">
          <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] px-1">
            Resolution
          </label>
          <div className="flex flex-wrap gap-2">
            {activeResConfig.available.map((res: string) => (
              <button
                key={res}
                type="button"
                onClick={() => setResolution(res)}
                className={`flex-1 cursor-pointer py-2 rounded-xl text-[10px] font-black border transition-all ${
                  resolution === res
                    ? "bg-pink-600 border-pink-500 shadow-[0_0_15px_rgba(219,39,119,0.4)]"
                    : "bg-white/5 border-white/10 text-gray-400 hover:border-white/20"
                }`}
              >
                {res}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
