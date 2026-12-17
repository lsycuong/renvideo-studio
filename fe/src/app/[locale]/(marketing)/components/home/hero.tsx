"use client";

import {
  Shield,
  Zap,
  Play,
  Image as ImageIcon,
  Video as VideoIcon,
} from "lucide-react";
import ButtonHero from "@/components/ui/button-hero";
import { Link } from "@/i18n/navigation";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-screen min-h-[100dvh] flex items-center justify-center overflow-hidden bg-black">
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_50%,rgba(0,0,0,0.8)_100%)] z-10 pointer-events-none" />{" "}
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="w-full h-full object-cover opacity-60"
          poster="https://cdn.pollo.ai/prod/public/video/index/index-editor.mp4"
        >
          <source
            src="https://cdn.pollo.ai/prod/public/video/index/index-editor.mp4"
            type="video/mp4"
          />
        </video>
      </div>

      <div className="container relative z-20 px-4 md:px-6 pt-24 md:pt-32 text-center">
        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-4xl md:text-5xl lg:text-7xl font-bold text-white tracking-tight mb-6"
        >
          Imagine. <br className="md:hidden" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-white to-purple-300 animate-gradient-x drop-shadow-sm">
            Realize.
          </span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
          className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-10 md:mb-12 font-light leading-relaxed"
        >
          Transform your text into stunning 4K cinematic videos in seconds.
          <br className="hidden md:block" />
          The most powerful creative platform for professional creators.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 mb-16 md:mb-20"
        >
          <Link href="/app?target=text2vid">
            <ButtonHero
              text="Create Video"
              fe_icon={<VideoIcon className="w-6 h-6 md:w-7 md:h-7" />}
            />
          </Link>

          <Link href="/app?target=text2img">
            <ButtonHero
              text="Create Image"
              fe_icon={<ImageIcon className="w-6 h-6 md:w-7 md:h-7" />}
            />
          </Link>
        </motion.div>

        {/* Trust/Tech Badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-wrap justify-center items-center gap-x-6 gap-y-3 text-white/40"
        >
          <BadgeItem icon={Shield} text="Enterprise Grade Security" />
          <div className="w-1 h-1 rounded-full bg-white/20 hidden md:block"></div>
          <BadgeItem icon={Zap} text="Real-time Rendering" />
          <div className="w-1 h-1 rounded-full bg-white/20 hidden md:block"></div>
          <BadgeItem icon={Play} text="8K Resolution Support" />
        </motion.div>
      </div>
    </section>
  );
}

function BadgeItem({ icon: Icon, text }: { icon: any; text: string }) {
  return (
    <div className="flex items-center gap-2">
      <Icon className="w-4 h-4" />
      <span className="text-[10px] md:text-xs font-mono uppercase tracking-wide">
        {text}
      </span>
    </div>
  );
}
