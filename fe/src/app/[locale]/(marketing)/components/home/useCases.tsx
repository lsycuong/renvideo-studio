// components/home/UseCases.tsx
"use client";

import { useState, useMemo, useEffect } from "react";
import {
  Video,
  ShoppingCart,
  Building,
  GraduationCap,
  Music,
  Heart,
  ArrowRight,
  CheckCircle2,
  Zap,
  Star,
  Quote,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// --- Data Constants (Giữ nguyên như cũ) ---
const CATEGORIES = [
  { id: "all", label: "All" },
  { id: "business", label: "Business" },
  { id: "creator", label: "Content Creator" },
  { id: "personal", label: "Personal" },
];

const USE_CASES = [
  // ... (Data cũ của bạn)
  {
    id: 1,
    title: "Influencer & Creator",
    desc: "Mass production of short-form videos for TikTok/Reels/Shorts.",
    category: "creator",
    icon: Video,
    color: "cyan",
    image:
      "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=800&auto=format&fit=crop",
    stats: [
      { label: "Tốc độ", value: "x10" },
      { label: "Engagement", value: "+300%" },
    ],
    features: ["Auto-Caption", "Trend AI", "Multi-format"],
  },
  {
    id: 2,
    title: "Enterprise Marketing",
    desc: "Automate advertising campaigns and large-scale branding.",
    category: "business",
    icon: Building,
    color: "purple",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=800&auto=format&fit=crop",
    stats: [
      { label: "Chi phí", value: "-70%" },
      { label: "ROI", value: "5x" },
    ],
    features: ["Brand Kit", "Team Roles", "Analytics"],
  },
  {
    id: 3,
    title: "E-Commerce",
    desc: "Transform product catalogs into automated review/demo videos.",
    category: "business",
    icon: ShoppingCart,
    color: "emerald",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=800&auto=format&fit=crop",
    stats: [
      { label: "Conversion", value: "+230%" },
      { label: "Traffic", value: "+180%" },
    ],
    features: ["Product Sync", "Bulk Create", "Ads Ready"],
  },
  {
    id: 4,
    title: "Education & L&D",
    desc: "Create engaging video content with AI Avatars and natural-sounding voiceovers.",
    category: "business",
    icon: GraduationCap,
    color: "amber",
    image:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=800&auto=format&fit=crop",
    stats: [
      { label: "Retention", value: "+150%" },
      { label: "Tiết kiệm", value: "85%" },
    ],
    features: ["AI Tutor", "Multi-lang", "Interactive"],
  },
  {
    id: 5,
    title: "Music & Entertainment",
    desc: "Visualizer and music video with 4K cinematic quality.",
    category: "creator",
    icon: Music,
    color: "rose",
    image:
      "https://images.unsplash.com/photo-1511379938547-c1f69419868d?q=80&w=800&auto=format&fit=crop",
    stats: [
      { label: "Quality", value: "4K" },
      { label: "Time", value: "-90%" },
    ],
    features: ["Audio Sync", "VFX Styles", "Cinematic"],
  },
  {
    id: 6,
    title: "Personal Memories",
    desc: "Preserve family moments in an emotional short film.",
    category: "personal",
    icon: Heart,
    color: "red",
    image:
      "https://images.unsplash.com/photo-1511988617509-a57c8a288659?q=80&w=800&auto=format&fit=crop",
    stats: [
      { label: "Templates", value: "500+" },
      { label: "Dễ dùng", value: "100%" },
    ],
    features: ["Smart Edit", "Filters", "One-click"],
  },
];

const TESTIMONIALS = [
  // ... (Data cũ)
  {
    name: "Minh Anh",
    role: "Top Creator @TikTok",
    content:
      "OMni AI helps me scale from 3 to 30 videos per week without hiring additional editors. Truly a game changer!",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=minhanh",
  },
  {
    name: "David Chen",
    role: "CMO @TechStart",
    content:
      "Video production costs reduced by 10x, while ad CTR doubled. Unbelievable!",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=david",
  },
  {
    name: "Sarah Nguyen",
    role: "E-com Owner",
    content:
      "The feature that turns product images into 3D videos is amazing. My shop saw a huge increase in sales within the first month.",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=sarah",
  },
];

// --- Helper Components ---

const UseCaseCard = ({ item }: { item: any }) => {
  const colorMap: Record<string, string> = {
    cyan: "text-cyan-400 border-cyan-500/20 hover:border-cyan-500/50 bg-cyan-500/10",
    purple:
      "text-purple-400 border-purple-500/20 hover:border-purple-500/50 bg-purple-500/10",
    emerald:
      "text-emerald-400 border-emerald-500/20 hover:border-emerald-500/50 bg-emerald-500/10",
    amber:
      "text-amber-400 border-amber-500/20 hover:border-amber-500/50 bg-amber-500/10",
    rose: "text-rose-400 border-rose-500/20 hover:border-rose-500/50 bg-rose-500/10",
    red: "text-red-400 border-red-500/20 hover:border-red-500/50 bg-red-500/10",
  };

  const Icon = item.icon;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      className="group relative h-full"
    >
      <div
        className={`relative h-full rounded-3xl overflow-hidden bg-[#111]/60 border border-white/10 transition-all duration-500 hover:shadow-2xl hover:-translate-y-1`}
      >
        {/* Image Header */}
        <div className="h-48 overflow-hidden relative">
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-full object-cover transition-transform duration-700 opacity-60 group-hover:opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-[#111]/50 to-transparent" />

          <div className="absolute top-4 right-4">
            <div
              className={`p-3 rounded-xl backdrop-blur-md border ${
                colorMap[item.color].split(" ")[1]
              } bg-black/50`}
            >
              <Icon size={24} className={colorMap[item.color].split(" ")[0]} />
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 pt-2">
          <h3 className="text-xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-400 transition-all">
            {item.title}
          </h3>
          <p className="text-gray-400 text-sm mb-6 line-clamp-2">{item.desc}</p>

          {/* Bento Stats Box */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            {item.stats.map((stat: any, i: number) => (
              <div
                key={i}
                className="bg-white/5 border border-white/5 rounded-xl p-3 text-center group-hover:bg-white/10 transition-colors"
              >
                <div
                  className={`text-lg font-bold ${
                    colorMap[item.color].split(" ")[0]
                  }`}
                >
                  {stat.value}
                </div>
                <div className="text-[10px] uppercase tracking-wider text-gray-500">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* Features Checklist */}
          <div className="space-y-2 mb-6">
            {item.features.map((feat: string, i: number) => (
              <div
                key={i}
                className="flex items-center gap-2 text-sm text-gray-300"
              >
                <CheckCircle2
                  size={14}
                  className="text-gray-500 group-hover:text-white transition-colors"
                />
                {feat}
              </div>
            ))}
          </div>

          {/* CTA */}
          <button className="w-full py-3 rounded-xl border border-white/10 flex items-center justify-center gap-2 text-sm font-medium text-white group-hover:bg-white group-hover:text-black transition-all">
            Explore Case Study <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

const TestimonialCard = ({ t }: { t: any }) => (
  <div className="bg-[#111]/60 border border-white/10 p-6 rounded-2xl relative group hover:border-white/20 transition-colors h-full">
    <Quote className="absolute top-6 right-6 text-white/5 w-10 h-10 group-hover:text-white/10 transition-colors" />
    <p className="text-gray-300 mb-6 leading-relaxed relative z-10 text-sm md:text-base">
      "{t.content}"
    </p>
    <div className="flex items-center gap-3 mt-auto">
      <img
        src={t.avatar}
        alt={t.name}
        className="w-10 h-10 rounded-full bg-white/10"
      />
      <div>
        <div className="text-white font-bold text-sm">{t.name}</div>
        <div className="text-cyan-400 text-xs font-medium">{t.role}</div>
      </div>
    </div>
  </div>
);

// --- Main Component ---
export default function UseCases() {
  const [activeTab, setActiveTab] = useState("all");
  const [mobileIndex, setMobileIndex] = useState(0); // State cho Mobile Carousel
  const [testimonialIndex, setTestimonialIndex] = useState(0); // State cho Testimonial Carousel

  const filteredData = useMemo(() => {
    if (activeTab === "all") return USE_CASES;
    return USE_CASES.filter((item) => item.category === activeTab);
  }, [activeTab]);

  // Reset index khi filter đổi
  useEffect(() => {
    setMobileIndex(0);
  }, [activeTab]);

  // --- Handlers ---
  const nextMobile = () =>
    setMobileIndex((prev) => (prev + 1) % filteredData.length);
  const prevMobile = () =>
    setMobileIndex(
      (prev) => (prev - 1 + filteredData.length) % filteredData.length,
    );

  const nextTestimonial = () =>
    setTestimonialIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  const prevTestimonial = () =>
    setTestimonialIndex(
      (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length,
    );

  return (
    <section className="py-24 bg-black relative overflow-hidden" id="solutions">
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[10%] right-[-10%] w-[600px] h-[600px] bg-cyan-900/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[10%] left-[-10%] w-[600px] h-[600px] bg-purple-900/10 rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 mb-6 backdrop-blur-md">
            <Zap size={14} className="text-yellow-400 fill-yellow-400" />
            <span className="text-xs font-bold text-white/80 uppercase tracking-wider">
              Solutions for Everyone
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            The power of AI for{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
              All fields
            </span>
          </h2>
          <p className="text-gray-400 text-lg">
            Experience the power of multiple advanced AI models with enhanced
            features and superior performance. Easily create unique,
            high-quality AI videos with OMni AI.
          </p>
        </div>

        {/* Filter Tabs - Horizontal Scroll on Mobile */}
        <div className="flex justify-center mb-12">
          <div className="flex overflow-x-auto no-scrollbar mask-fade-edges max-w-full px-4 md:px-0">
            <div className="flex flex-nowrap md:flex-wrap gap-2 p-1.5 bg-white/5 border border-white/10 rounded-full backdrop-blur-md min-w-max mx-auto">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveTab(cat.id)}
                  className={`relative px-6 py-2.5 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                    activeTab === cat.id
                      ? "text-white"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  {activeTab === cat.id && (
                    <motion.div
                      layoutId="activeUseCaseTab"
                      className="absolute inset-0 bg-white/10 border border-white/10 rounded-full shadow-sm"
                      transition={{
                        type: "spring",
                        bounce: 0.2,
                        duration: 0.6,
                      }}
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* --- USE CASES DISPLAY --- */}

        {/* 1. Desktop & Tablet Grid (Hidden on Mobile) */}
        <motion.div
          layout
          className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-24"
        >
          <AnimatePresence mode="popLayout">
            {filteredData.map((item) => (
              <UseCaseCard key={item.id} item={item} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* 2. Mobile Carousel (Hidden on Desktop/Tablet) */}
        <div className="md:hidden mb-24">
          <AnimatePresence mode="wait">
            <motion.div
              key={mobileIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              <UseCaseCard item={filteredData[mobileIndex]} />
            </motion.div>
          </AnimatePresence>

          {/* Mobile Controls */}
          {filteredData.length > 1 && (
            <div className="flex items-center justify-center gap-6 mt-6">
              <button
                onClick={prevMobile}
                className="p-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 active:scale-95 transition-all text-white"
              >
                <ChevronLeft size={20} />
              </button>
              <span className="text-sm font-mono text-gray-500">
                {mobileIndex + 1} / {filteredData.length}
              </span>
              <button
                onClick={nextMobile}
                className="p-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 active:scale-95 transition-all text-white"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          )}
        </div>

        {/* --- TESTIMONIALS (Wall of Love) --- */}
        <div className="border-t border-white/10 pt-20">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-white mb-2">
              Used by over 100 creators
            </h3>
            <div className="flex justify-center gap-1">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star
                  key={i}
                  size={16}
                  className="text-yellow-500 fill-yellow-500"
                />
              ))}
            </div>
          </div>

          {/* Desktop Grid */}
          <div className="hidden md:grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, idx) => (
              <TestimonialCard key={idx} t={t} />
            ))}
          </div>

          {/* Mobile Carousel for Testimonials */}
          <div className="md:hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={testimonialIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
              >
                <TestimonialCard t={TESTIMONIALS[testimonialIndex]} />
              </motion.div>
            </AnimatePresence>

            <div className="flex justify-center gap-2 mt-6">
              {TESTIMONIALS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setTestimonialIndex(idx)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    idx === testimonialIndex ? "bg-white w-6" : "bg-white/20"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
}
