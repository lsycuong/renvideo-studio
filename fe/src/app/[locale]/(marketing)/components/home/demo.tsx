// components/home/DemoSection.tsx
"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  Play,
  Pause,
  ArrowDown,
  Clock,
  TrendingUp,
  ShoppingBag,
  FileText,
  Lightbulb,
  Presentation,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  Sparkles,
  Maximize2,
  Volume2,
  VolumeX,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// --- Types & Data (Có thể tách ra file riêng nếu muốn) ---
interface DemoData {
  id: number;
  title: string;
  desc: string;
  icon: React.ReactNode;
  tags: string[];
  before: {
    label: string;
    content: string;
    type: "image" | "text";
    src?: string; // Image URL if type is image
    details: string[];
  };
  after: {
    label: string;
    content: string;
    videoUrl: string;
    details: string[];
  };
  stats: { label: string; value: string; icon: any }[];
}

const DEMO_DATA: DemoData[] = [
  {
    id: 1,
    title: "E-Commerce",
    desc: "Convert the product still image into a Cinematic 4K advertisement video.",
    icon: <ShoppingBag size={18} />,
    tags: ["Marketing", "Sales"],
    before: {
      label: "Input: Still Image",
      content: "Boring product image with little depth.",
      type: "image",
      src: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      details: ["No movement", "Lacks emotion"],
    },
    after: {
      label: "Output: Video AI",
      content: "Engaging advertisement video with lighting effects.",
      videoUrl: "https://cdn.pollo.ai/prod/public/video/index/index-editor.mp4", // Placeholder video
      details: ["3D Effects", "230% CTR Increase"],
    },
    stats: [
      { label: "Creation Time", value: "30s", icon: Clock },
      { label: "Engagement", value: "+230%", icon: TrendingUp },
    ],
  },
  {
    id: 2,
    title: "Education",
    desc: "Convert dry text documents into engaging AI Avatar video lectures.",
    icon: <Presentation size={18} />,
    tags: ["Training", "L&D"],
    before: {
      label: "Input: Text/Slide",
      content: "Dry text documents, hard to absorb.",
      type: "text",
      details: ["Time-consuming to read", "Difficult to remember"],
    },
    after: {
      label: "Output: AI Lecturer",
      content: "Engaging AI lecturer delivering multilingual presentations.",
      videoUrl: "https://cdn.pollo.ai/prod/public/video/index/index-video.mp4",
      details: ["Natural voice", "Multilingual support"],
    },
    stats: [
      { label: "Time Saved", value: "85%", icon: TrendingUp },
      { label: "Comprehension", value: "95%", icon: Lightbulb },
    ],
  },
  {
    id: 3,
    title: "Social Viral",
    desc: "Create a TikTok/Reels video with millions of views from a rough script idea.",
    icon: <Sparkles size={18} />,
    tags: ["Viral", "Gen Z"],
    before: {
      label: "Input: Idea",
      content: "Just rough script ideas.",
      type: "text",
      details: ["No script", "Unclear concept"],
    },
    after: {
      label: "Output: Viral Video",
      content:
        "Video that catches trends, with background music and automatic effects.",
      videoUrl:
        "https://videocdn.pollo.ai/web-cdn/pollo/production/cmbjwibt70kuydtf5u19m6d08/wm/1766042686263-a9a1f3d5-a42f-4e89-8a22-ab2e6391c395.mp4",
      details: ["Automatic Editing", "Auto-Captions"],
    },
    stats: [
      { label: "Creation Time", value: "45s", icon: Clock },
      { label: "Reach", value: "10K+", icon: TrendingUp },
    ],
  },
];

// --- Main Component ---
export default function DemoSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isMuted, setIsMuted] = useState(true);

  const videoRef = useRef<HTMLVideoElement>(null);
  const currentDemo = DEMO_DATA[activeIndex];

  // Auto-slide logic (chỉ chạy khi video không playing thủ công)
  useEffect(() => {
    if (isPlaying) return;
    const interval = setInterval(() => {
      handleNext();
    }, 8000);
    return () => clearInterval(interval);
  }, [activeIndex, isPlaying]);

  // Reset video state khi đổi slide
  useEffect(() => {
    setIsPlaying(false);
    setProgress(0);
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.load(); // Reload source mới
      // Optional: Auto play video khi chuyển slide
      // videoRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  }, [activeIndex]);

  const handleNext = () => {
    setActiveIndex((prev) => (prev === DEMO_DATA.length - 1 ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? DEMO_DATA.length - 1 : prev - 1));
  };

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) videoRef.current.pause();
    else videoRef.current.play();
    setIsPlaying(!isPlaying);
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      const p =
        (videoRef.current.currentTime / videoRef.current.duration) * 100;
      setProgress(p);
    }
  };

  return (
    <section className="pt-24 pb-44 bg-black relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute mt-20 top-0 left-4/9 w-96 h-96 bg-blue-500/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-30 right-1/4 w-196 h-50 bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none mix-blend-overlay"></div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-full border border-white/10 bg-white/5 mb-6"
          >
            <Sparkles size={14} className="text-cyan-400" />
            <span className="text-xs font-mono text-cyan-200 tracking-wider uppercase">
              AI Transformation Engine
            </span>
          </motion.div>
          <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-cyan-100 to-purple-100 bg-clip-text text-transparent">
            From Idea{" "}
            <span className="bg-gradient-to-r from-cyan-100 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
              to Masterpiece
            </span>
          </h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-white/60"
          >
            See how OMniAI's core technology redefines your video creation
            process.
          </motion.p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {DEMO_DATA.map((demo, idx) => (
            <button
              key={demo.id}
              onClick={() => setActiveIndex(idx)}
              className={`relative px-6 py-3 rounded-full flex items-center gap-2 text-sm font-medium transition-all duration-300 ${
                activeIndex === idx
                  ? "text-white"
                  : "text-white/40 hover:text-white/80"
              }`}
            >
              {activeIndex === idx && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 bg-white/10 border border-white/10 rounded-full"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              <span className="relative z-10">{demo.icon}</span>
              <span className="relative z-10">{demo.title}</span>
            </button>
          ))}
        </div>

        {/* Main Showcase Area */}
        <div className="relative max-w-6xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
              className="grid lg:grid-cols-12 gap-8 items-stretch"
            >
              {/* Left Column: Input (Before) + Context */}
              <div className="lg:col-span-4 flex flex-col gap-6">
                {/* Info Card */}
                <div className="bg-[#111] border border-white/10 rounded-2xl p-6 flex-1 flex flex-col justify-center">
                  <div className="flex gap-2 mb-4">
                    {currentDemo.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 bg-white/5 rounded text-[10px] uppercase font-bold tracking-wider text-white/50 border border-white/5"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">
                    {currentDemo.title}
                  </h3>
                  <p className="text-white/60 mb-6">{currentDemo.desc}</p>

                  {/* Before Preview Box */}
                  <div className="mt-auto">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
                      <span className="text-xs font-bold text-white/40 uppercase tracking-widest">
                        Input Data
                      </span>
                    </div>
                    <div className="aspect-video rounded-xl bg-[#0a0a0a] border border-dashed border-white/10 p-4 relative overflow-hidden group">
                      {currentDemo.before.type === "image" ? (
                        <img
                          src={currentDemo.before.src}
                          alt="Input"
                          className="w-full h-full object-cover opacity-60 grayscale group-hover:grayscale-0 transition-all duration-500"
                        />
                      ) : (
                        <div className="flex flex-col gap-2">
                          <div className="h-2 w-3/4 bg-white/10 rounded animate-pulse"></div>
                          <div className="h-2 w-full bg-white/10 rounded animate-pulse delay-75"></div>
                          <div className="h-2 w-1/2 bg-white/10 rounded animate-pulse delay-150"></div>
                          <FileText className="absolute bottom-4 right-4 text-white/10 w-8 h-8" />
                        </div>
                      )}
                      <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity">
                        <span className="text-xs bg-black/80 px-2 py-1 rounded text-white border border-white/10">
                          Original Source
                        </span>
                      </div>
                    </div>
                    <div className="mt-3 space-y-1">
                      {currentDemo.before.details.map((d, i) => (
                        <div
                          key={i}
                          className="flex items-center gap-2 text-xs text-red-400/60"
                        >
                          <VolumeX size={12} /> {d}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              {/* --- CONNECTORS --- */}

              {/* 1. Mobile/Tablet Connector (Vertical Flow) */}
              <div className="lg:hidden flex flex-col items-center justify-center -my-4 relative z-10 py-2">
                {/* Gradient Line Top */}
                <div className="h-8 w-[1px] bg-gradient-to-b from-transparent via-blue-500/50 to-blue-500"></div>

                {/* Glowing Icon */}
                <div className="bg-[#000] border border-blue-500/30 p-2 rounded-full shadow-[0_0_15px_rgba(59,130,246,0.4)] relative">
                  <div className="absolute inset-0 bg-blue-500/20 rounded-full animate-ping opacity-20"></div>
                  <ArrowDown className="w-5 h-5 text-blue-400 animate-bounce" />
                </div>

                {/* Gradient Line Bottom */}
                <div className="h-8 w-[1px] bg-gradient-to-b from-blue-500 to-transparent"></div>
              </div>

              {/* 2. Desktop Connector (Horizontal/Middle Column) */}
              <div className="hidden lg:flex flex-col items-center justify-center col-span-1 relative">
                <div className="h-full w-[1px] bg-gradient-to-b from-transparent via-white/10 to-transparent absolute"></div>
                <div className="z-10 bg-[#000] border border-white/20 p-2 rounded-full shadow-[0_0_15px_rgba(59,130,246,0.5)] group-hover:scale-110 transition-transform duration-500">
                  <Sparkles className="w-5 h-5 text-blue-400 animate-pulse" />
                </div>
              </div>

              {/* Right Column: Output (After) */}
              <div className="lg:col-span-7">
                <div className="h-full bg-[#111] border border-white/10 rounded-2xl p-2 relative group overflow-hidden shadow-2xl shadow-blue-900/10">
                  {/* Video Player Container */}
                  <div className="relative rounded-xl overflow-hidden aspect-video bg-black">
                    <video
                      ref={videoRef}
                      src={currentDemo.after.videoUrl}
                      className="w-full h-full object-cover"
                      loop
                      autoPlay
                      muted={isMuted}
                      playsInline
                      onTimeUpdate={handleTimeUpdate}
                      onEnded={() => setIsPlaying(false)}
                    />

                    {/* Video Overlay Controls */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                      {/* Play/Pause Center (Visible when paused) */}
                      {!isPlaying && (
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                          <motion.button
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center pointer-events-auto hover:bg-white/30 transition-all border border-white/20"
                            onClick={togglePlay}
                          >
                            <Play className="w-6 h-6 text-white ml-1 fill-white" />
                          </motion.button>
                        </div>
                      )}

                      <div className="flex items-center gap-4">
                        <button
                          onClick={togglePlay}
                          className="text-white hover:text-blue-400 transition-colors"
                        >
                          {isPlaying ? (
                            <Pause size={20} fill="currentColor" />
                          ) : (
                            <Play size={20} fill="currentColor" />
                          )}
                        </button>

                        {/* Custom Progress Bar */}
                        <div
                          className="flex-1 h-1 bg-white/20 rounded-full cursor-pointer relative overflow-hidden"
                          onClick={(e) => {
                            const rect =
                              e.currentTarget.getBoundingClientRect();
                            const pos = (e.clientX - rect.left) / rect.width;
                            if (videoRef.current)
                              videoRef.current.currentTime =
                                pos * videoRef.current.duration;
                          }}
                        >
                          <motion.div
                            className="absolute top-0 left-0 bottom-0 bg-gradient-to-r from-blue-500 to-purple-500"
                            style={{ width: `${progress}%` }}
                          />
                        </div>

                        <button
                          onClick={() => setIsMuted(!isMuted)}
                          className="text-white/70 hover:text-white"
                        >
                          {isMuted ? (
                            <VolumeX size={18} />
                          ) : (
                            <Volume2 size={18} />
                          )}
                        </button>
                        <button className="text-white/70 hover:text-white">
                          <Maximize2 size={18} />
                        </button>
                      </div>
                    </div>

                    {/* Tag label */}
                    <div className="absolute top-4 left-4 flex gap-2">
                      <div className="bg-blue-500/20 backdrop-blur-md border border-blue-500/30 text-blue-300 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse"></div>
                        AI GENERATED
                      </div>
                    </div>
                  </div>

                  {/* Stats Row inside the card */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 mt-2">
                    {currentDemo.stats.map((stat, i) => {
                      const Icon = stat.icon;
                      return (
                        <div key={i} className="flex flex-col">
                          <span className="text-xs text-white/40 mb-1">
                            {stat.label}
                          </span>
                          <div className="flex items-center gap-2 text-white font-bold">
                            <Icon size={14} className="text-blue-400" />
                            {stat.value}
                          </div>
                        </div>
                      );
                    })}

                    {/* Details checklist */}
                    <div className="col-span-2 hidden md:flex items-center justify-end gap-3">
                      {currentDemo.after.details.map((d, i) => (
                        <div
                          key={i}
                          className="flex items-center gap-1.5 text-xs font-medium text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded border border-emerald-500/20"
                        >
                          <CheckCircle2 size={12} /> {d}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Nav Buttons (Absolute) */}
          <button
            onClick={handlePrev}
            className="absolute top-1/2 -left-12 -translate-y-1/2 p-3 rounded-full text-white/20 hover:text-white hover:bg-white/5 transition-all hidden xl:block"
          >
            <ChevronLeft size={32} />
          </button>
          <button
            onClick={handleNext}
            className="absolute top-1/2 -right-12 -translate-y-1/2 p-3 rounded-full text-white/20 hover:text-white hover:bg-white/5 transition-all hidden xl:block"
          >
            <ChevronRight size={32} />
          </button>
        </div>
      </div>
    </section>
  );
}
