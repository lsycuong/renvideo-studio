"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export const AIToolCard = ({ tool }: { tool: any }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isInnerHovered, setIsInnerHovered] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (tool.videoUrl && isHovered && videoRef.current) {
      videoRef.current.play().catch(() => {});
    } else if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  }, [isHovered, tool.videoUrl]);

  return (
    <div className="relative">
      <div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => {
          setIsHovered(false);
          setIsInnerHovered(false);
        }}
        className="flex items-center gap-4 p-1 rounded-xl hover:bg-white/[0.03] transition-all cursor-pointer border border-transparent hover:border-white/5 group relative"
      >
        <div
          onMouseEnter={() => setIsInnerHovered(true)}
          className="w-24 h-16 rounded-lg overflow-hidden shrink-0 border border-white/10 shadow-lg relative bg-zinc-900"
        >
          {tool.videoUrl ? (
            <video
              ref={videoRef}
              src={tool.videoUrl}
              muted
              loop
              playsInline
              className="w-full h-full object-cover"
            />
          ) : (
            <img
              src={tool.imgUrl || tool.img}
              alt={tool.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
          )}
        </div>

        <div className="flex flex-col min-w-0">
          <span className="text-white text-sm font-black uppercase truncate">
            {tool.name}
          </span>
          <p className="text-zinc-500 text-xs truncate mt-0.5 font-medium">
            {tool.desc}
          </p>
        </div>
      </div>

      <AnimatePresence>
        {isInnerHovered && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="absolute top-full left-0 mt-4 z-[50] w-72 aspect-video rounded-2xl overflow-hidden border border-white/20 shadow-[0_25px_60px_rgba(0,0,0,0.9)] pointer-events-none"
          >
            {tool.videoUrl ? (
              <video
                src={tool.videoUrl}
                autoPlay
                muted
                loop
                className="w-full h-full object-cover"
              />
            ) : (
              <img
                src={tool.imgUrl || tool.img}
                alt={tool.name}
                className="w-full h-full object-cover"
              />
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
