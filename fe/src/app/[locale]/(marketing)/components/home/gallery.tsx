// components/gallery/GallerySection.tsx
"use client";

import React, { useState, useMemo, useEffect } from "react";
import {
  Play,
  ChevronLeft,
  ChevronRight,
  Heart,
  Share2,
  Search,
  Filter,
  X,
  Download,
  Bookmark,
  Sparkles,
  Users,
  Copy,
  CheckCircle2,
  Grid as GridIcon,
  List as ListIcon,
  Trophy,
  Flame,
  Zap,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// --- Mock Data ---
const CATEGORIES = [
  { id: "all", label: "All", icon: GridIcon },
  { id: "trending", label: "Trending", icon: Flame },
  { id: "featured", label: "Featured", icon: Trophy },
  { id: "cyberpunk", label: "Cyberpunk", icon: Zap },
  { id: "nature", label: "Nature", icon: Sparkles },
];

const GALLERY_ITEMS = [
  {
    id: 1,
    title: "Neon Cyberpunk Racer",
    author: "alex_creator",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=alex",
    image:
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=800&auto=format&fit=crop",
    likes: "2.4K",
    views: "12K",
    category: "cyberpunk",
    duration: "0:45",
    prompt:
      "Futuristic racing car in neon tunnel, 8k resolution, unreal engine 5 render, cinematic lighting",
    tags: ["Cyberpunk", "Speed", "Neon"],
    featured: true,
  },
  {
    id: 2,
    title: "Bioluminescent Forest",
    author: "nature_ai",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=nature",
    image:
      "https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?q=80&w=800&auto=format&fit=crop",
    likes: "1.8K",
    views: "8K",
    category: "nature",
    duration: "1:20",
    prompt:
      "Mystical forest with glowing mushrooms, fireflies, fog, fantasy art style, detailed texture",
    tags: ["Nature", "Fantasy", "Magic"],
    featured: false,
  },
  {
    id: 3,
    title: "Space Whale Nebula",
    author: "cosmic_mind",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=cosmic",
    image:
      "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?q=80&w=800&auto=format&fit=crop",
    likes: "3.2K",
    views: "15K",
    category: "featured",
    duration: "0:55",
    prompt:
      "Giant whale swimming in space nebula, stars, galaxies, ethereal, dreamlike, digital painting",
    tags: ["Space", "Dream", "Surreal"],
    featured: true,
  },
  {
    id: 4,
    title: "Abstract Fluid Motion",
    author: "art_flow",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=art",
    image:
      "https://images.unsplash.com/photo-1542744095-fcf48d80b0fd?q=80&w=800&auto=format&fit=crop",
    likes: "950",
    views: "4K",
    category: "trending",
    duration: "0:30",
    prompt:
      "Liquid colors mixing, abstract 3d fluid simulation, vivid colors, smooth motion, 4k",
    tags: ["Abstract", "Fluid", "Colorful"],
    featured: false,
  },
  {
    id: 5,
    title: "Underwater City",
    author: "deep_sea",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=deep",
    image:
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=800&auto=format&fit=crop",
    likes: "4.1K",
    views: "22K",
    category: "trending",
    duration: "1:15",
    prompt:
      "Atlantis underwater city, ancient ruins, schools of fish, god rays, cinematic shot",
    tags: ["Ocean", "Sci-fi", "Water"],
    featured: true,
  },
  {
    id: 6,
    title: "Cyber Samurai",
    author: "ronin_ai",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=ronin",
    image:
      "https://images.unsplash.com/photo-1483356256511-b48749959172?q=80&w=800&auto=format&fit=crop",
    likes: "2.9K",
    views: "10K",
    category: "cyberpunk",
    duration: "0:50",
    prompt:
      "Cybernetic samurai in rain, night city background, katana glowing, highly detailed armor",
    tags: ["Warrior", "Japan", "Cyberpunk"],
    featured: false,
  },
  {
    id: 7,
    title: "Space Whale Nebula",
    author: "cosmic_mind",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=cosmic",
    image:
      "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?q=80&w=800&auto=format&fit=crop",
    likes: "3.2K",
    views: "15K",
    category: "featured",
    duration: "0:55",
    prompt:
      "Giant whale swimming in space nebula, stars, galaxies, ethereal, dreamlike, digital painting",
    tags: ["Space", "Dream", "Surreal"],
    featured: true,
  },
  {
    id: 8,
    title: "Bioluminescent Forest",
    author: "nature_ai",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=nature",
    image:
      "https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?q=80&w=800&auto=format&fit=crop",
    likes: "1.8K",
    views: "8K",
    category: "nature",
    duration: "1:20",
    prompt:
      "Mystical forest with glowing mushrooms, fireflies, fog, fantasy art style, detailed texture",
    tags: ["Nature", "Fantasy", "Magic"],
    featured: false,
  },
];

// --- Sub-Components ---

// 1. Filter Bar
// components/gallery/FilterBar.tsx
const FilterBar = ({ activeTab, setActiveTab, setSearch }: any) => {
  return (
    <div className="flex flex-col lg:flex-row items-center justify-between gap-4 mb-8 lg:mb-12">
      {/* 1. Search & Sort (Mobile: Đưa lên đầu để dễ thao tác) */}
      <div className="w-full lg:w-auto flex items-center gap-3 order-1 lg:order-2">
        <div className="relative flex-1 lg:w-64 group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4 group-focus-within:text-blue-400 transition-colors" />
          <input
            type="text"
            placeholder="Search prompt, tag..."
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-full text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all"
          />
        </div>
        <button className="p-2.5 bg-white/5 border border-white/10 rounded-full text-gray-400 hover:text-white hover:bg-white/10 transition-colors flex-shrink-0">
          <Filter size={18} />
        </button>
      </div>

      {/* 2. Categories (Mobile: Trượt ngang Scrollable) */}
      <div className="w-full lg:w-auto order-2 lg:order-1 overflow-hidden">
        <div className="flex lg:flex-wrap items-center gap-2 p-1.5 overflow-x-auto no-scrollbar mask-fade-edges">
          {/* Container style adjustment for mobile scroll */}
          <div className="flex lg:contents gap-2 min-w-full lg:min-w-0 pr-4 lg:pr-0">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`relative px-4 py-2 rounded-full text-sm font-medium transition-colors flex items-center gap-2 whitespace-nowrap flex-shrink-0 ${
                  activeTab === cat.id
                    ? "text-white"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                {activeTab === cat.id && (
                  <motion.div
                    layoutId="activeFilter"
                    className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-cyan-800 rounded-full"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  <cat.icon size={14} /> {cat.label}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* CSS Utility cho thanh scroll (có thể để trong global css) */}
      <style jsx>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        /* Hiệu ứng mờ 2 bên mép trên mobile để gợi ý scroll */
        @media (max-width: 1024px) {
          .mask-fade-edges {
            mask-image: linear-gradient(
              to right,
              transparent,
              black 10px,
              black 90%,
              transparent
            );
            -webkit-mask-image: linear-gradient(
              to right,
              transparent,
              black 10px,
              black 90%,
              transparent
            );
          }
        }
      `}</style>
    </div>
  );
};

// 2. Gallery Card
const GalleryCard = ({ item, onClick }: any) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.3 }}
      className="group relative break-inside-avoid mb-6 cursor-pointer"
      onClick={() => onClick(item)}
    >
      <div className="relative rounded-2xl overflow-hidden bg-gray-900 border border-white/10 shadow-xl transition-all duration-500 hover:shadow-blue-500/10 hover:border-blue-500/30">
        {/* Image */}
        <div className="aspect-[4/3] overflow-hidden relative">
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-[2px]" />

          {/* Hover Play Button */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-75 group-hover:scale-100">
            <div className="w-14 h-14 rounded-full bg-white/20  flex items-center justify-center border border-white/30 text-white shadow-2xl">
              <Play className="ml-1 fill-white" size={24} />
            </div>
          </div>

          {/* Top Badges */}
          <div className="absolute top-3 left-3 flex gap-2">
            {item.featured && (
              <span className="px-2 py-1 bg-yellow-500/20 text-yellow-300 text-xs font-bold rounded-md border border-yellow-500/30 backdrop-blur-sm flex items-center gap-1">
                <Trophy size={10} /> TOP
              </span>
            )}
            <span className="px-2 py-1 bg-black/60 text-white text-xs font-mono rounded-md backdrop-blur-sm flex items-center gap-1">
              <Play size={10} /> {item.duration}
            </span>
          </div>
        </div>

        {/* Info */}
        <div className="p-4 bg-gradient-to-b from-[#1a1a1a] to-[#0f0f0f]">
          <h3 className="text-white font-bold truncate mb-1 group-hover:text-blue-400 transition-colors">
            {item.title}
          </h3>
          <div className="flex items-center justify-between text-xs text-gray-400">
            <div className="flex items-center gap-2">
              <img
                src={item.avatar}
                className="w-5 h-5 rounded-full bg-white/10"
                alt="avatar"
              />
              <span className="truncate max-w-[80px]">@{item.author}</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1">
                <Heart
                  size={12}
                  className="group-hover:text-red-400 transition-colors"
                />{" "}
                {item.likes}
              </span>
              <span className="flex items-center gap-1">
                <Users size={12} /> {item.views}
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// 3. Detail Modal
const DetailModal = ({ item, onClose }: { item: any; onClose: () => void }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(item.prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.95, y: 20 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-5xl bg-[#111] border border-white/10 rounded-3xl overflow-hidden shadow-2xl grid lg:grid-cols-5 max-h-[90vh]"
      >
        {/* Left: Media Preview */}
        <div className="lg:col-span-3 bg-black relative flex items-center justify-center overflow-hidden border-b lg:border-b-0 lg:border-r border-white/10 group">
          <img
            src={item.image}
            alt="preview"
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
          <button className="absolute inset-0 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
            <div className="w-20 h-20 bg-white/10 backdrop-blur-xl rounded-full flex items-center justify-center border border-white/20 hover:bg-blue-600 hover:border-blue-500 transition-colors shadow-[0_0_30px_rgba(0,0,0,0.5)]">
              <Play className="w-8 h-8 text-white fill-white ml-1" />
            </div>
          </button>

          {/* Quick Actions Overlay */}
          <div className="absolute top-4 right-4 flex flex-col gap-3">
            <button
              className="p-3 bg-black/40 backdrop-blur-md border border-white/10 rounded-full hover:bg-white/10 text-white transition-all hover:scale-105"
              title="Save"
            >
              <Bookmark size={20} />
            </button>
            <button
              className="p-3 bg-black/40 backdrop-blur-md border border-white/10 rounded-full hover:bg-white/10 text-white transition-all hover:scale-105"
              title="Share"
            >
              <Share2 size={20} />
            </button>
          </div>
        </div>

        {/* Right: Details */}
        <div className="lg:col-span-2 p-6 lg:p-8 flex flex-col h-full overflow-y-auto custom-scrollbar bg-[#111]">
          {/* Header */}
          <div className="flex items-start justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-white mb-2 leading-tight">
                {item.title}
              </h2>
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <img
                  src={item.avatar}
                  className="w-6 h-6 rounded-full bg-gray-700"
                />
                <span className="text-white font-medium">@{item.author}</span>
                <span className="w-1 h-1 rounded-full bg-gray-600" />
                <span>{item.views} views</span>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/10 rounded-full transition-colors text-gray-400 hover:text-white"
            >
              <X size={24} />
            </button>
          </div>

          {/* Prompt Section */}
          <div className="bg-white/5 border border-white/10 rounded-xl p-4 mb-6 relative group">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-blue-400 uppercase tracking-widest flex items-center gap-1">
                <Sparkles size={12} /> AI Prompt
              </span>
              <button
                onClick={handleCopy}
                className="p-1.5 rounded-lg hover:bg-white/10 transition-colors text-gray-400 hover:text-white flex items-center gap-1.5 text-xs"
              >
                {copied ? (
                  <CheckCircle2 size={14} className="text-green-400" />
                ) : (
                  <Copy size={14} />
                )}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
            <p className="text-sm text-gray-300 font-mono leading-relaxed opacity-80 group-hover:opacity-100 transition-opacity">
              {item.prompt}
            </p>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-8">
            {item.tags.map((tag: string) => (
              <span
                key={tag}
                className="px-3 py-1 bg-white/5 border border-white/5 rounded-lg text-xs font-medium text-gray-300 hover:text-white hover:border-white/20 transition-colors cursor-pointer"
              >
                #{tag}
              </span>
            ))}
          </div>

          {/* Actions & Footer */}
          <div className="mt-auto pt-6 border-t border-white/10 flex flex-col gap-3">
            <button className="w-full py-3.5 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold rounded-xl shadow-lg shadow-blue-900/20 transition-all transform active:scale-[0.98] flex items-center justify-center gap-2">
              <Sparkles size={18} /> Remix this Creation
            </button>
            <button className="w-full py-3.5 bg-white/5 border border-white/10 hover:bg-white/10 text-white font-bold rounded-xl transition-all flex items-center justify-center gap-2">
              <Download size={18} /> Download HD
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

// --- Main Component ---
export default function GallerySection() {
  const [activeTab, setActiveTab] = useState("all");
  const [search, setSearch] = useState("");
  const [selectedItem, setSelectedItem] = useState<any>(null);

  // Mobile Carousel State
  const [mobileIndex, setMobileIndex] = useState(0);

  // Filter Logic
  const filteredItems = useMemo(() => {
    return GALLERY_ITEMS.filter((item) => {
      const matchesTab =
        activeTab === "all" ||
        (activeTab === "trending" ? true : item.category === activeTab) ||
        (activeTab === "featured" ? item.featured : false);
      const matchesSearch =
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));
      return matchesTab && matchesSearch;
    });
  }, [activeTab, search]);

  // Reset mobile index when filters change
  useEffect(() => {
    setMobileIndex(0);
  }, [activeTab, search]);

  // Carousel Handlers
  const nextMobileItem = () => {
    setMobileIndex((prev) => (prev + 1) % filteredItems.length);
  };

  const prevMobileItem = () => {
    setMobileIndex(
      (prev) => (prev - 1 + filteredItems.length) % filteredItems.length,
    );
  };

  return (
    <section
      className="pb-24 px-4 bg-black min-h-screen relative overflow-hidden"
      id="gallery"
    >
      {/* Background Noise/Gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-black to-black pointer-events-none" />

      <div className="container mx-auto max-w-7xl relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold text-white tracking-tight"
          >
            Explore{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-cyan-700">
              Community
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 text-lg max-w-2xl mx-auto"
          >
            Discover thousands of creative AI videos from the OMniAI community.
            Get inspired and start your journey.
          </motion.p>
        </div>

        <FilterBar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          setSearch={setSearch}
        />

        {/* 1. DESKTOP/LAPTOP VIEW: Masonry Grid (Hidden on LG and below) */}
        <motion.div
          layout
          className="hidden lg:grid grid-cols-3 xl:grid-cols-4 gap-6"
        >
          <AnimatePresence>
            {filteredItems.map((item) => (
              <GalleryCard
                key={item.id}
                item={item}
                onClick={setSelectedItem}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* 2. MOBILE/TABLET VIEW: Carousel (Hidden on Desktop) */}
        <div className="lg:hidden">
          <AnimatePresence mode="wait">
            {filteredItems.length > 0 && (
              <motion.div
                key={mobileIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
              >
                <GalleryCard
                  item={filteredItems[mobileIndex]}
                  onClick={setSelectedItem}
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Controls for Mobile */}
          {filteredItems.length > 1 && (
            <div className="flex items-center justify-between mt-4 px-2">
              <button
                onClick={prevMobileItem}
                className="p-3 rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/10 active:scale-95 transition-all"
              >
                <ChevronLeft size={24} />
              </button>

              <div className="text-sm font-medium text-gray-400">
                {mobileIndex + 1} / {filteredItems.length}
              </div>

              <button
                onClick={nextMobileItem}
                className="p-3 rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/10 active:scale-95 transition-all"
              >
                <ChevronRight size={24} />
              </button>
            </div>
          )}
        </div>

        {/* Empty State */}
        {filteredItems.length === 0 && (
          <div className="text-center py-20">
            <div className="inline-flex justify-center items-center w-16 h-16 rounded-full bg-white/5 mb-4">
              <Search className="text-white/20 w-8 h-8" />
            </div>
            <p className="text-gray-500">Không tìm thấy kết quả nào phù hợp.</p>
          </div>
        )}

        {/* Load More Trigger (Visual only - Desktop only) */}
        <div className="mt-16 text-center hidden lg:block">
          <button className="px-8 py-3 rounded-full border border-white/10 text-white/60 hover:text-white hover:bg-white/5 transition-all text-sm font-medium">
            Load More Creations
          </button>
        </div>
      </div>

      {/* Modal Overlay */}
      <AnimatePresence>
        {selectedItem && (
          <DetailModal
            item={selectedItem}
            onClose={() => setSelectedItem(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
