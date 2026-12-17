"use client";

import { useTranslations } from "next-intl";
import { Crown, Zap, Database } from "lucide-react"; // Sử dụng Coins thay cho chữ Credits

interface UserBalanceProps {
  user: any;
  onClick?: () => void;
}

export default function UserBalance({ user, onClick }: UserBalanceProps) {
  const t = useTranslations("common");

  const getInitials = (user: any) => {
    if (user?.firstName) return user.firstName.charAt(0).toUpperCase();
    if (user?.lastName) return user.lastName.charAt(0).toUpperCase();
    return "G";
  };

  const tier = user?.tier?.toLowerCase();

  /**
   * Render Badge tên gói ở hàng trên
   */
  const renderTierBadge = () => {
    if (tier === "pro") {
      return (
        <div className="flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-purple-500/10 border border-purple-500/20 text-[9px] font-black uppercase tracking-widest text-purple-400">
          <Crown size={10} strokeWidth={3} />
          PRO
        </div>
      );
    }

    if (tier === "lite") {
      return (
        <div className="flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-cyan-500/10 border border-cyan-500/20 text-[9px] font-black uppercase tracking-widest text-cyan-400">
          <Zap size={10} strokeWidth={3} fill="currentColor" />
          LITE
        </div>
      );
    }

    return null;
  };

  return (
    <div
      onClick={onClick}
      className="flex items-center gap-2 px-2 py-1.5 rounded-2xl bg-zinc-900/50 border border-white/10 hover:bg-zinc-800/50 transition-all cursor-pointer group select-none"
    >
      <div className="hidden lg:flex flex-col items-end gap-1">
        {renderTierBadge()}

        <div className="flex items-center gap-1.5">
          <div className="font-black text-sm text-zinc-100 tracking-tight">
            {user?.credits?.toLocaleString() || "0"}
          </div>
          <Database
            size={12}
            className="text-amber-400 opacity-80"
            strokeWidth={2.5}
          />
        </div>
      </div>

      <div className="relative">
        <div
          className={`w-10 h-10 rounded-full overflow-hidden border transition-all duration-300 flex items-center justify-center bg-zinc-950 shadow-inner relative ${
            tier === "pro"
              ? "border-purple-500/40 shadow-purple-500/10"
              : tier === "lite"
                ? "border-cyan-500/40 shadow-cyan-500/10"
                : "border-white/10"
          } group-hover:scale-105 group-hover:border-white/30`}
        >
          {user?.avatar ? (
            <img
              src={user.avatar}
              alt="Avatar"
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = "none";
              }}
            />
          ) : (
            <span
              className={`flex items-center justify-center w-full h-full text-sm font-black tracking-tighter select-none border rounded-full ${
                tier === "pro"
                  ? "bg-gradient-to-br from-purple-900/40 via-zinc-900 to-black text-purple-400 border-purple-500/10"
                  : "bg-gradient-to-br from-cyan-900/40 via-zinc-900 to-black text-cyan-400 border-cyan-500/10"
              }`}
            >
              {getInitials(user)}
            </span>
          )}
          <div className="absolute inset-0 pointer-events-none rounded-full bg-gradient-to-tr from-white/5 to-transparent opacity-50" />
        </div>

        {/* Online Indicator */}
        <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 rounded-full border-2 border-[#0a0a0a] z-10 shadow-sm shadow-emerald-500/20"></div>
      </div>
    </div>
  );
}
