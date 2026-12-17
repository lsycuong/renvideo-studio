"use client";

import React from "react";

interface PromptInputProps {
  prompt: string;
  setPrompt: (v: string) => void;
  activeFeature: string;
  activeTab: "video" | "image";
}

export const PromptInput: React.FC<PromptInputProps> = ({
  prompt,
  setPrompt,
  activeFeature,
  activeTab,
}) => {
  return (
    <div className="flex-1 min-w-[280px] relative">
      <textarea
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        className="w-full h-full bg-transparent text-gray-100 placeholder-gray-600 resize-none outline-none text-lg leading-relaxed custom-scrollbar pt-2"
        placeholder={
          activeTab === "image"
            ? "Describe the picture you want to create..."
            : "What is your video idea?"
        }
      />

      {/* AI Feature Badge - Nhìn giống như nhãn hệ thống xịn */}
      <div className="absolute bottom-0 right-0 pointer-events-none transition-opacity group-focus-within:opacity-100">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md text-cyan-400 text-[10px] font-black uppercase tracking-widest shadow-2xl">
          <div className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-pulse" />
          {activeFeature}
        </div>
      </div>
    </div>
  );
};
