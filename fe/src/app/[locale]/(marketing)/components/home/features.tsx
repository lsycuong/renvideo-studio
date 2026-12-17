// components/Features.tsx
"use client"; // Bắt buộc thêm directive này vì chúng ta dùng hooks (useState, useRef)

import { useState, useRef, useEffect } from "react";
import {
  Zap,
  Palette,
  Globe,
  Shield,
  Cpu,
  Clock,
  Sparkles,
} from "lucide-react";

const features = [
  {
    icon: <Zap className="w-6 h-6" />,
    title: "Speed",
    description: "Create high-quality AI videos in just 2-3 minutes",
    stats: "2-3 minutes",
    tag: "Fast",
    details: [
      "Real-time processing",
      "Export nhanh 4K",
      "Instant preview",
      "Batch processing",
    ],
    color: "from-cyan-500/20 to-blue-500/20",
    activeColor: "bg-cyan-500", // Thêm màu cho dot
  },
  {
    icon: <Palette className="w-6 h-6" />,
    title: "Diverse Styles",
    description: "Over 50 professional design styles and templates",
    stats: "50+ styles",
    tag: "Creative",
    details: ["Cinematic", "Anime", "3D Animation", "Realistic"],
    color: "from-purple-500/20 to-pink-500/20",
    activeColor: "bg-purple-500",
  },
  {
    icon: <Globe className="w-6 h-6" />,
    title: "Smart Multi-language",
    description: "Support for over 50 languages with natural AI voice",
    stats: "50 languages",
    tag: "Global",
    details: [
      "Natural-sounding AI voice",
      "Automatic subtitle generation",
      "Real-time translation",
      "Localization",
    ],
    color: "from-green-500/20 to-emerald-500/20",
    activeColor: "bg-green-500",
  },
  {
    icon: <Shield className="w-6 h-6" />,
    title: "Standard Security",
    description:
      "End-to-end encryption and compliance with security regulations",
    stats: "100% secure",
    tag: "Secure",
    details: [
      "GDPR compliant",
      "No data saved",
      "Private workspace",
      "Enterprise grade",
    ],
    color: "from-yellow-500/20 to-amber-500/20",
    activeColor: "bg-yellow-500",
  },
  {
    icon: <Cpu className="w-6 h-6" />,
    title: "Next-Gen AI",
    description: "Using SOTA models with 4K video quality",
    stats: "4K quality",
    tag: "Advanced",
    details: [
      "4K resolution",
      "HD quality",
      "Smart rendering",
      "Neural networks",
    ],
    color: "from-red-500/20 to-orange-500/20",
    activeColor: "bg-red-500",
  },
  {
    icon: <Clock className="w-6 h-6" />,
    title: "Time Optimization",
    description:
      "Reduce production time by 90% compared to traditional methods",
    stats: "90% faster",
    tag: "Efficient",
    details: [
      "Auto editing",
      "Smart templates",
      "Workflow automation",
      "Bulk processing",
    ],
    color: "from-indigo-500/20 to-violet-500/20",
    activeColor: "bg-indigo-500",
  },
];

export default function Features() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // Xử lý sự kiện scroll để cập nhật active dot
  const handleScroll = () => {
    if (scrollRef.current) {
      const scrollLeft = scrollRef.current.scrollLeft;
      const width = scrollRef.current.offsetWidth;
      // Tính toán index dựa trên vị trí scroll
      const newIndex = Math.round(scrollLeft / width);
      setActiveIndex(newIndex);
    }
  };

  // Xử lý click vào dot để scroll đến item
  const scrollTo = (index: number) => {
    if (scrollRef.current) {
      const width = scrollRef.current.offsetWidth;
      scrollRef.current.scrollTo({
        left: width * index,
        behavior: "smooth",
      });
      setActiveIndex(index);
    }
  };

  return (
    <section
      id="features"
      className="py-20 px-4 md:px-8 relative overflow-hidden"
    >
      <div className="container mx-auto max-w-7xl relative z-10">
        {/* Header */}
        <div className="text-center mb-16 relative">
          <div className="inline-flex items-center gap-2 px-3 py-2 rounded-full border border-white/10 bg-white/5 mb-6">
            <Sparkles size={14} className="text-cyan-400" />
            <span className="text-xs font-mono text-cyan-200 tracking-wider uppercase">
              AI POWERED FEATURES
            </span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-cyan-100 to-purple-100 bg-clip-text text-transparent">
            Breakthrough{" "}
            <span className="bg-gradient-to-r from-cyan-100 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
              feature
            </span>
          </h2>

          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Discover the comprehensive set of features designed to transform
            your ideas into professional videos in just a few clicks
          </p>
        </div>

        {/* LAYOUT LOGIC:
            - Mobile/Tablet (< lg): Flex, overflow-x-auto (ngang), snap-x (hút dính).
            - Desktop (>= lg): Grid, 3 columns, tắt scroll.
         */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="
            flex overflow-x-auto snap-x snap-mandatory scrollbar-hide gap-6 pb-4
            lg:grid lg:grid-cols-3 lg:overflow-visible lg:snap-none lg:pb-0
          "
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }} // Ẩn scrollbar trên Firefox/IE
        >
          {features.map((feature, index) => (
            <div
              key={index}
              className="
                relative group
                min-w-full flex-shrink-0 snap-center
                lg:min-w-0 lg:snap-align-none
              "
            >
              <div
                className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-100  transition-opacity duration-500`}
              ></div>

              <div className="relative glass-effect rounded-2xl p-8 transition-all duration-500 glass-glow glass-shine border border-white/10 group-hover:border-white/20 h-full">
                <div className="absolute top-0 right-0 w-20 h-20 overflow-hidden">
                  <div className="absolute -top-10 -right-10 w-20 h-20 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transform rotate-45 transition-all duration-500"></div>
                </div>

                <div className="flex items-start justify-between mb-6">
                  <div className="relative">
                    <div
                      className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color}/20 border border-white/10 flex items-center justify-center`}
                    >
                      <div className="text-white">{feature.icon}</div>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="text-2xl font-bold text-white">
                      {feature.stats}
                    </div>
                    <div className="text-xs text-gray-400">Performance</div>
                  </div>
                </div>

                <h3 className="text-xl font-bold mb-4 relative">
                  {feature.title}
                  <span className=" absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-200 to-cyan-600 group-hover:w-full transition-all duration-500"></span>
                </h3>

                <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                  {feature.description}
                </p>
                <div className="pt-4 border-t border-white/10 mt-4">
                  <div className="grid grid-cols-2 gap-2">
                    {feature.details.map((detail, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-cyan-500 to-purple-500"></div>
                        <span className="text-xs text-gray-300">{detail}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="absolute inset-0 overflow-hidden rounded-2xl pointer-events-none">
                  {[...Array(5)].map((_, i) => (
                    <div
                      key={i}
                      className="absolute w-1 h-1 bg-white rounded-full opacity-0 group-hover:opacity-20"
                      style={{
                        top: `${20 + i * 15}%`,
                        left: `${10 + i * 20}%`,
                        animation: `float ${
                          2 + i * 0.5
                        }s infinite ease-in-out alternate`,
                      }}
                    ></div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Dots Navigation - Chỉ hiện trên Mobile/Tablet (hidden on lg) */}
        <div className="flex justify-center gap-3 mt-8 lg:hidden">
          {features.map((item, index) => (
            <button
              key={index}
              onClick={() => scrollTo(index)}
              className={`
                h-2 rounded-full transition-all duration-300 
                ${
                  activeIndex === index
                    ? `w-8 ${item.activeColor || "bg-cyan-400"}`
                    : "w-2 bg-white/20 hover:bg-white/40"
                }
              `}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
