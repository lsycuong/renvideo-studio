"use client";

import React, { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface BannerSliderProps {
  bannerItems: any[];
}

export const BannerSlider: React.FC<BannerSliderProps> = ({ bannerItems }) => {
  const bannerScrollRef = useRef<HTMLDivElement>(null);

  const scrollBanner = (direction: "left" | "right") => {
    if (bannerScrollRef.current) {
      const container = bannerScrollRef.current;
      const firstItem = container.firstElementChild as HTMLElement;
      if (!firstItem) return;

      const itemWidth = firstItem.offsetWidth + 10;
      const scrollAmount =
        direction === "left"
          ? container.scrollLeft - itemWidth
          : container.scrollLeft + itemWidth;

      container.scrollTo({
        left: scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="relative group/slider w-full overflow-hidden">
      <button
        onClick={() => scrollBanner("left")}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-3 bg-black/40 hover:bg-black/70 text-white rounded-full transition-all opacity-0 group-hover/slider:opacity-100 hidden md:flex border border-white/10 shadow-2xl"
      >
        <ChevronLeft size={28} />
      </button>
      <button
        onClick={() => scrollBanner("right")}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-3 bg-black/40 hover:bg-black/70 text-white rounded-full transition-all opacity-0 group-hover/slider:opacity-100 hidden md:flex border border-white/10 shadow-2xl"
      >
        <ChevronRight size={28} />
      </button>
      <div
        ref={bannerScrollRef}
        className="flex gap-5 overflow-x-auto snap-x snap-mandatory px-1 pb-2 scrollbar-hide"
        style={{
          WebkitOverflowScrolling: "touch",
        }}
      >
        {bannerItems.map((item) => (
          <div
            key={item.id}
            className="min-w-[90%] aspect-[4/3] md:min-w-[48%] md:aspect-[16/10] 2xl:min-w-[32.5%] relative rounded-[1.5rem] md:rounded-[2.5rem] overflow-hidden snap-center cursor-pointer group/card border border-white/5 shadow-2xl transition-all duration-300"
          >
            <video
              src={item.videoUrl}
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-full object-cover transition-transform duration-700 group-hover/card:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-4 md:p-8">
              <h2 className="text-white text-xl md:text-2xl lg:text-3xl font-black uppercase italic tracking-tighter leading-none">
                {item.tag}
              </h2>
              <p className="text-white/60 text-[10px] md:text-xs mt-2 font-bold tracking-widest hidden md:block">
                {item.subTag || "CLICK TO EXPLORE"}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
