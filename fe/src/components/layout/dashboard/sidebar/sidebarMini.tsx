import { ImageIcon, Video } from "lucide-react";
import SidebarItem from "./sidebarItem";

interface SidebarMiniProps {
  mode: "video" | "image";
  setMode: (mode: "video" | "image") => void;
  allFeatures: any;
  activeFeature: string;
  onFeatureClick: (id: string) => void;
}

export default function SidebarMini({
  mode,
  setMode,
  allFeatures,
  activeFeature,
  onFeatureClick,
}: SidebarMiniProps) {
  const currentFeatures = Object.values(allFeatures).filter(
    (f: any) => f.mode === mode,
  );

  return (
    <aside className="w-24 hidden lg:flex flex-col border-r border-white/5 bg-[var(--background)] h-full relative z-20">
      <div className="">
        <div className="flex items-center justify-between bg-zinc-900/50  border border-white/5">
          <button
            onClick={() => setMode("image")}
            className={`flex-1 cursor-pointer flex justify-center py-2.5 rounded-lg transition-all ${
              mode === "image"
                ? "bg-white text-black shadow-lg"
                : "text-zinc-300"
            }`}
          >
            <ImageIcon size={20} />
          </button>
          <button
            onClick={() => setMode("video")}
            className={`flex-1 cursor-pointer flex justify-center py-2.5 rounded-lg transition-all ${
              mode === "video"
                ? "bg-white text-black shadow-lg"
                : "text-zinc-300"
            }`}
          >
            <Video size={20} />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar p-3 space-y-2">
        {currentFeatures.map((feature: any) => (
          <SidebarItem
            key={feature.id}
            icon={<feature.icon size={20} />}
            label={feature.name}
            shortLabel={feature.id}
            collapsed={true}
            active={activeFeature === feature.id}
            onClick={() => onFeatureClick(feature.id)}
          />
        ))}
      </div>
    </aside>
  );
}
