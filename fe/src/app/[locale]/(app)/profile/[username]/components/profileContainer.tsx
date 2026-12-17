"use client";

import { useState } from "react";
import {
  MapPin,
  Link as LinkIcon,
  Calendar,
  MoreHorizontal,
  Share2,
  CheckCircle2,
  Image as ImageIcon,
  Video,
  Heart,
  Sparkles,
} from "lucide-react";
import HistoryItem from "../../../components/generate/historyItem";

// Mock data cho danh sách tác phẩm
const MOCK_WORKS = [
  {
    id: 1,
    url: "/video1.mp4",
    cover_url: "/cover1.jpg",
    model: "VIDU-Q2",
    size: "HD",
    duration: "00:05",
    createdAt: Date.now(),
  },
];

export default function ProfileContainer({ username }: { username: string }) {
  const [activeTab, setActiveTab] = useState<"creations" | "likes">(
    "creations",
  );

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white overflow-x-hidden">
      {/* 1. COVER IMAGE */}
      <div className="h-64 md:h-80 w-full relative">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-900 via-purple-900 to-zinc-900" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none" />

        {/* Quick Actions on Cover */}
        <div className="absolute top-4 right-4 md:top-8 md:right-8 flex gap-3">
          <button className="p-2 bg-black/30 hover:bg-black/50 backdrop-blur-md rounded-full text-white transition-all cursor-pointer" aria-label="Share profile">
            <Share2 size={18} aria-hidden="true" />
          </button>
          <button className="p-2 bg-black/30 hover:bg-black/50 backdrop-blur-md rounded-full text-white transition-all cursor-pointer" aria-label="Show more profile options">
            <MoreHorizontal size={18} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* 2. PROFILE INFO SECTION */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative -mt-20 mb-12">
        <div className="flex flex-col md:flex-row items-end md:items-start gap-6">
          {/* Avatar */}
          <div className="relative">
            <div className="w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-[#0a0a0a] bg-zinc-800 overflow-hidden shadow-2xl">
              <img
                src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${username}`}
                alt={`${username}'s Profile`}
                className="w-full h-full object-cover"
              />
            </div>
            {/* Pro Badge */}
            <div
              className="absolute bottom-2 right-2 bg-black text-white p-1.5 rounded-full border border-zinc-700 shadow-lg"
              title="Pro Creator"
            >
              <Sparkles
                size={16}
                className="text-yellow-400 fill-yellow-400"
                aria-hidden="true"
              />
            </div>
          </div>

          {/* Info Text */}
          <div className="flex-1 pt-4 md:pt-24 md:pb-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-3xl font-black text-white tracking-tight">
                    {username}
                  </h1>
                  <CheckCircle2
                    size={20}
                    className="text-cyan-400 fill-cyan-400/20"
                    aria-hidden="true"
                  />
                </div>
                <p className="text-zinc-400 font-bold text-sm tracking-wide">
                  @{username.toLowerCase()} • AI Artist & Filmmaker
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3">
                <button className="px-6 py-2.5 rounded-xl bg-white text-black font-black text-xs uppercase tracking-widest hover:bg-zinc-200 transition-all active:scale-95 shadow-xl">
                  Follow
                </button>
                <button className="px-6 py-2.5 rounded-xl bg-zinc-800 text-white font-black text-xs uppercase tracking-widest border border-white/10 hover:bg-zinc-700 transition-all active:scale-95">
                  Message
                </button>
              </div>
            </div>

            {/* Bio & Stats */}
            <div className="mt-6 flex flex-col md:flex-row gap-6 md:gap-12 text-sm text-zinc-400">
              <p className="max-w-xl text-zinc-300 font-medium leading-relaxed">
                Exploring the boundaries of imagination with AI Video
                generation. Creating surreal landscapes and futuristic
                narratives. 🌌🎥
              </p>
              <div className="flex items-center gap-6 shrink-0 border-t md:border-t-0 md:border-l border-white/10 pt-4 md:pt-0 md:pl-6">
                <div className="text-center md:text-left">
                  <span className="block text-xl font-black text-white">
                    1.2k
                  </span>
                  <span className="text-[10px] uppercase font-black tracking-widest text-zinc-500">
                    Followers
                  </span>
                </div>
                <div className="text-center md:text-left">
                  <span className="block text-xl font-black text-white">
                    450
                  </span>
                  <span className="text-[10px] uppercase font-black tracking-widest text-zinc-500">
                    Creations
                  </span>
                </div>
                <div className="text-center md:text-left">
                  <span className="block text-xl font-black text-white">
                    8.5k
                  </span>
                  <span className="text-[10px] uppercase font-black tracking-widest text-zinc-500">
                    Likes
                  </span>
                </div>
              </div>
            </div>

            {/* Meta Links */}
            <div className="flex items-center gap-4 mt-6 text-[11px] font-black uppercase tracking-widest text-zinc-400">
              <div className="flex items-center gap-1.5">
                <MapPin size={12} className="text-zinc-600" aria-hidden="true" /> Global
              </div>
              <div className="flex items-center gap-1.5 hover:text-cyan-400 transition-colors cursor-pointer">
                <LinkIcon size={12} className="text-zinc-600" aria-hidden="true" /> {username.toLowerCase()}-AI.com
              </div>
              <div className="flex items-center gap-1.5">
                <Calendar size={12} className="text-zinc-600" aria-hidden="true" /> Joined Dec 2024
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. CONTENT TABS & GRID */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="flex items-center gap-8 border-b border-white/5 mb-8" role="tablist">
          <button
            onClick={() => setActiveTab("creations")}
            role="tab"
            aria-selected={activeTab === "creations"}
            className={`flex items-center gap-2 pb-4 text-xs font-black uppercase tracking-widest border-b-2 transition-all cursor-pointer ${
              activeTab === "creations"
                ? "border-white text-white"
                : "border-transparent text-zinc-500 hover:text-zinc-300"
            }`}
          >
            <Video size={16} aria-hidden="true" /> Creations
          </button>
          <button
            onClick={() => setActiveTab("likes")}
            role="tab"
            aria-selected={activeTab === "likes"}
            className={`flex items-center gap-2 pb-4 text-xs font-black uppercase tracking-widest border-b-2 transition-all cursor-pointer ${
              activeTab === "likes"
                ? "border-white text-white"
                : "border-transparent text-zinc-500 hover:text-zinc-300"
            }`}
          >
            <Heart size={16} aria-hidden="true" /> Liked
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {MOCK_WORKS.map((item) => (
            <HistoryItem key={item.id} item={item} />
          ))}

          {/* Placeholder for demo */}
          {[1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className="aspect-video bg-zinc-900/40 rounded-2xl border border-white/5 flex flex-col items-center justify-center group cursor-pointer hover:border-white/20 transition-all space-y-3"
            >
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-zinc-600 group-hover:text-cyan-400 group-hover:bg-cyan-500/10 transition-all border border-transparent group-hover:border-cyan-500/20 shadow-inner">
                <ImageIcon size={24} aria-hidden="true" />
              </div>
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-600 group-hover:text-zinc-300 transition-colors">
                Locked Creation {i}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
