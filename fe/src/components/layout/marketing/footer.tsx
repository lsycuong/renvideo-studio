"use client";

import React, { useEffect, useState } from "react";
import {
  Twitter,
  Facebook,
  Instagram,
  Youtube,
  Linkedin,
  Sparkles,
  ArrowRight,
  Mail,
  CheckCircle2,
  Phone,
  MapPin,
} from "lucide-react";
import { Link } from "@/i18n/navigation";
import { useParams } from "next/dist/client/components/navigation";

// --- Data ---
const FOOTER_LINKS = {
  product: [
    { label: "Text to Video", href: "/app?target=text2vid", badge: "New" },
    { label: "Image to Video", href: "/app?target=img2vid" },
    { label: "Text to Image", href: "/app?target=text2img" },
    { label: "Image to Image", href: "/app?target=img2img" },
    { label: "Pricing", href: "/pricing" },
  ],
  company: [
    { label: "Terms of Service", href: "/terms-of-service" },
    { label: "Privacy Policy", href: "/privacy-policy", badge: "Hiring" },
    { label: "Refund Policy", href: "/refund-policy" },
    { label: "Credits FAQs", href: "/credits-faqs" },
  ],
};

const SOCIALS = [
  { icon: Twitter, href: "#" },
  { icon: Facebook, href: "#" },
  { icon: Instagram, href: "#" },
  { icon: Linkedin, href: "#" },
  { icon: Youtube, href: "#" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "success">("idle");
  const [mounted, setMounted] = useState(false);
  const params = useParams();
  const locale = params?.locale || "en";

  // ✅ Khắc phục Hydration Error bằng cách xác nhận đã mount ở Client
  useEffect(() => {
    setMounted(true);
  }, []);

  // Hàm xử lý prefix locale cho URL (nếu anh đang dùng next-intl hoặc middleware locale)
  const getLocalizedHref = (href: string) => `/${locale}${href}`;

  // Nếu chưa mounted, trả về một bản render rỗng hoặc skeleton để server và client khớp nhau ban đầu
  if (!mounted) {
    return <div className="min-h-[200px]" />; // Hoặc phần footer tĩnh tối giản
  }
  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("success");
    setTimeout(() => setStatus("idle"), 3000);
    setEmail("");
  };

  return (
    <footer className="bg-black relative overflow-hidden border-t border-white/10 pt-20 pb-10">
      {/* Background Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-gradient-to-b from-gray-900/10 via-transparent to-transparent pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        {/* 2. Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16 border-b border-white/10 pb-16">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-6">
            <Link href="/" className="flex items-center gap-2 z-50">
              <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-black">
                <Sparkles className="w-5 h-5 fill-current" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">
                OMni<span className="text-white/50 font-light">AI</span>
              </span>
            </Link>
            <div className="space-y-3">
              <p className="text-zinc-400 text-sm leading-relaxed max-w-sm">
                A powerful AI video generation platform. Empowering creators to
                turn ideas into cinematic reality in seconds.
              </p>

              {/* Doanh nghiệp & Liên hệ */}
              <div className="pt-2 space-y-2">
                <p className="text-zinc-300 text-sm font-medium uppercase">
                  OMNI - AI GENERATIVE PLATFORM
                </p>

                <div className="flex flex-col gap-1.5">
                  <span className="text-zinc-400 text-sm flex items-start gap-2 transition-colors py-0.5">
                    <MapPin size={14} className="mt-1 shrink-0" />

                    <span>
                      8th Floor, Licogi 13 Building, No. 164 Khuất Duy Tiến
                      Street, Thanh Xuân Trung Ward, Thanh Xuân District, Hanoi,
                      Vietnam
                    </span>
                  </span>

                  <a
                    href="tel:0865811722"
                    className="text-zinc-400 hover:text-white text-sm flex items-center gap-2 transition-colors"
                  >
                    <Phone size={14} /> +84 865 811 722
                  </a>

                  {/* CỰC KỲ QUAN TRỌNG: Nên dùng email tên miền thay vì @gmail.com để chuyên nghiệp hơn */}
                  <a
                    href="mailto:opthousandcontact@gmail.com"
                    className="text-zinc-400 hover:text-white text-sm flex items-center gap-2 transition-colors w-fit"
                  >
                    <Mail size={14} /> opthousandcontact@gmail.com
                  </a>
                </div>
              </div>
            </div>

            {/* Social Icons */}
            {/* <div className="flex gap-3 pt-2">
              {SOCIALS.map((Item, idx) => (
                <a
                  key={idx}
                  href={Item.href}
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/10 hover:border-white/30 transition-all"
                >
                  <Item.icon size={18} />
                </a>
              ))}
            </div> */}
          </div>

          {/* Links Columns */}
          <div className="lg:col-span-2">
            <h4 className="font-bold text-white mb-6">Product</h4>
            <ul className="space-y-4">
              {FOOTER_LINKS.product.map((link, i) => (
                <li key={`prod-${i}`}>
                  <a
                    href={getLocalizedHref(link.href)}
                    className="text-zinc-400 hover:text-blue-400 text-sm flex items-center gap-2 transition-colors group w-fit"
                  >
                    {link.label}
                    {link.badge && (
                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-400 border border-blue-500/30">
                        {link.badge}
                      </span>
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-bold text-white mb-6">Company</h4>
            <ul className="space-y-4">
              {FOOTER_LINKS.company.map((link, i) => (
                <li key={i}>
                  <a
                    href={link.href}
                    className="text-zinc-400 hover:text-yellow-500 text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h4 className="font-bold text-white mb-6">Stay up to date</h4>
            <p className="text-zinc-400 text-sm mb-4">
              Receive updates on new features and creative video tips.
            </p>

            {/* Newsletter Input */}
            <form onSubmit={handleSubscribe} className="relative max-w-sm">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 w-5 h-5" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full pl-12 pr-12 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all text-sm"
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-white hover:bg-gray-100 text-black rounded-lg transition-colors"
              >
                {status === "success" ? (
                  <CheckCircle2 size={16} />
                ) : (
                  <ArrowRight size={16} />
                )}
              </button>
            </form>
            <p className="text-xs text-zinc-500 mt-3">
              No spam. Unsubscribe anytime.
            </p>
          </div>
        </div>

        {/* 3. Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-sm">
          <div className="text-zinc-500">
            © 2026 OMniAI Inc. All rights reserved.
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 text-zinc-400">
              <div className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </div>
              All Systems Operational
            </div>

            <div className="flex gap-4 text-zinc-500">
              <a
                href="/privacy-policy"
                className="hover:text-white transition-colors"
              >
                Privacy
              </a>
              <a
                href="/terms-of-service"
                className="hover:text-white transition-colors"
              >
                Terms
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
