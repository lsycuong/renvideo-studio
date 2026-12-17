"use client";

import React, { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence } from "framer-motion";
import AIGeneratorInterface from "./AIGeneratorInterface";

// --- IMPORT COMPONENTS ---
import { AIToolCard } from "./components/AIToolCard";
import { VideoShowcaseSection } from "./components/VideoShowcaseSection";
import { BannerSlider } from "./components/BannerSlider";
import { StickyCategoryNav } from "./components/StickyCategoryNav";

// --- IMPORT CONSTANTS ---
import {
  BANNER_ITEMS,
  CATEGORIES_DATA,
  AI_TOOLS,
} from "@/constants/videosHome";

const GLOBAL_HEADER_HEIGHT = 64;
const STICKY_NAV_HEIGHT = 64;

const DancingGrid: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>("");
  const [showStickyNav, setShowStickyNav] = useState(false);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  const handleRedirectAfterTaskCreated = (taskId: string) => {
    if (taskId) {
      router.push(`/app?taskId=${taskId}&processing=true`);
    }
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setShowStickyNav(entry.boundingClientRect.top <= GLOBAL_HEADER_HEIGHT);
      },
      { threshold: 0 },
    );
    if (sentinelRef.current) observer.observe(sentinelRef.current);
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const elementPosition =
        element.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition =
        elementPosition - (GLOBAL_HEADER_HEIGHT + STICKY_NAV_HEIGHT + 20);
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen px-4 md:px-8 w-full pb-20 bg-[var(--bgHome)] relative font-sans">
      <AnimatePresence>
        <StickyCategoryNav
          show={showStickyNav}
          categories={CATEGORIES_DATA}
          activeCategory={activeCategory}
          scrollToSection={scrollToSection}
          topOffset={GLOBAL_HEADER_HEIGHT}
        />
      </AnimatePresence>

      <div className="w-full mx-auto space-y-6">
        {/* SECTION: GENERATOR */}
        <AIGeneratorInterface
          setIsProcessing={() => {}}
          onSuccess={() => router.push(`/app?tab=history`)}
          onError={() => {}}
          onTaskCreated={handleRedirectAfterTaskCreated}
        />

        {/* SECTION: BANNER SLIDER */}
        <BannerSlider bannerItems={BANNER_ITEMS} />

        {/* SECTION: AI TOOLS */}
        <div className="px-2">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-white text-2xl font-bold tracking-tight uppercase italic">
              AI Tools
            </h2>
            <button className="text-zinc-500 hover:text-white transition-colors text-sm font-medium">
              View all
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {AI_TOOLS.map((tool) => (
              <AIToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        </div>

        <div ref={sentinelRef} className="h-px w-full invisible" />

        {/* DYNAMIC CONTENT GROUPS */}
        <div className="space-y-12">
          {CATEGORIES_DATA.map((cat) => (
            <VideoShowcaseSection
              key={cat.id}
              id={cat.id}
              title={cat.title}
              videos={cat.videos}
              maxHeight="850px"
              onActive={(id: string) => setActiveCategory(id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default DancingGrid;
