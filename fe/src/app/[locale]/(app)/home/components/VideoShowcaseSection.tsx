"use client";

import React, { useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import VideoCard from "../VideoCard";
import { useMasonry } from "../useMasonry";

const GLOBAL_HEADER_HEIGHT = 64;
const STICKY_NAV_HEIGHT = 64;

interface VideoShowcaseSectionProps {
  id: string;
  title: string;
  videos: any[];
  maxHeight?: string;
  onActive: (id: string) => void;
}

export const VideoShowcaseSection: React.FC<VideoShowcaseSectionProps> = ({
  id,
  title,
  videos,
  maxHeight = "850px",
  onActive,
}) => {
  const columns = useMasonry(videos);
  const router = useRouter();
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) onActive(id);
      },
      { threshold: 0.1, rootMargin: "-20% 0px -60% 0px" },
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, [id, onActive]);

  return (
    <section
      id={id}
      ref={sectionRef}
      className="space-y-6 relative scroll-mt-32"
    >
      <h2 className="text-white text-2xl font-black uppercase italic tracking-tighter px-2">
        {title}
      </h2>
      <div
        className="relative overflow-hidden w-full rounded-[2rem]"
        style={{ maxHeight }}
      >
        <div className="flex gap-4 items-start w-full">
          {columns.map((columnData, i) => (
            <div key={i} className="flex-1 flex flex-col gap-4 min-w-0">
              {columnData.map((video: any) => (
                <VideoCard key={video.id} video={video} />
              ))}
            </div>
          ))}
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-80 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/80 to-transparent z-20 flex flex-col items-center justify-end pb-10">
          <button
            onClick={() => router.push(`/app?category=${id}`)}
            className="group flex items-center gap-2 px-5 py-2 rounded-full bg-white/5 border border-white/10 text-white text-[10px] font-black uppercase tracking-[0.3em] hover:bg-white/10 transition-all shadow-2xl backdrop-blur-xl"
          >
            View all {title}{" "}
            <ArrowRight
              size={14}
              className="group-hover:translate-x-1 transition-transform"
            />
          </button>
        </div>
      </div>
    </section>
  );
};
