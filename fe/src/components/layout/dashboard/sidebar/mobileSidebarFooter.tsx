import { Crown } from "lucide-react";
import { useTranslations } from "next-intl";

interface MobileSidebarFooterProps {
  isPro: boolean;
  onUpgrade: () => void;
}

export default function MobileSidebarFooter({
  isPro,
  onUpgrade,
}: MobileSidebarFooterProps) {
  const t = useTranslations("menu.side_bar");

  return (
    <div className="p-4 border-t border-white/5 space-y-4 shrink-0 bg-[var(--background)]">
      <button
        onClick={onUpgrade}
        className={`w-full py-3 rounded-xl text-white text-xs font-black uppercase relative overflow-hidden group ${
          isPro
            ? "bg-zinc-800 border border-yellow-500/30"
            : "bg-gradient-to-r from-red-500 via-purple-500 to-cyan-500"
        }`}
      >
        <div className="flex items-center justify-center gap-2 relative z-10">
          <Crown
            size={16}
            className={isPro ? "text-yellow-400" : "text-white"}
          />
          <span>{isPro ? t("pro_member") : t("upgrade_pro")}</span>
        </div>
        {!isPro && (
          <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white/20 opacity-30 group-hover:animate-shine" />
        )}
      </button>
    </div>
  );
}
