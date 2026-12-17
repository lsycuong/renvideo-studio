import { motion } from "framer-motion";
import { Crown, CheckCircle, Zap } from "lucide-react";
import { useTranslations } from "next-intl";

interface SidebarFooterProps {
  collapsed: boolean;
  isPro: boolean;
  onUpgrade: () => void;
}

export default function SidebarFooter({
  collapsed,
  isPro,
  onUpgrade,
}: SidebarFooterProps) {
  const t = useTranslations("menu.side_bar");

  return (
    <div
      className={`flex items-center ${collapsed ? "flex-col gap-2" : "gap-3"}`}
    >
      <button
        onClick={onUpgrade}
        className={`w-full h-10 cursor-pointer flex items-center justify-center rounded-xl text-white text-[11px] font-black uppercase transition-all active:scale-95 relative overflow-hidden group/btn px-3 ${
          isPro
            ? "bg-zinc-800 border border-yellow-500/50 shadow-[0_0_15px_-5px_rgba(234,179,8,0.3)]"
            : "bg-gradient-to-r from-red-500 via-purple-600 to-cyan-500"
        }`}
      >
        <div
          className={`flex items-center ${
            collapsed ? "justify-center" : "justify-between w-full"
          } gap-2 relative z-10`}
        >
          <div className="flex items-center gap-2">
            <Crown
              size={20}
              className={`${
                isPro ? "text-yellow-400" : "text-yellow-300"
              } group-hover/btn:scale-110 transition-transform drop-shadow-[0_0_5px_rgba(253,224,71,0.5)]`}
            />

            {!collapsed && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="tracking-wider whitespace-nowrap"
              >
                {isPro ? t("pro_member") : t("upgrade_pro")}
              </motion.span>
            )}
          </div>

          {!collapsed &&
            (isPro ? (
              <CheckCircle size={14} className="text-yellow-400" />
            ) : (
              <Zap size={14} className="fill-white animate-pulse" />
            ))}
        </div>

        {!isPro && (
          <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover/btn:animate-[shimmer_2s_infinite]" />
        )}
      </button>
    </div>
  );
}
