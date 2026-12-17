"use client";

import { useState, useRef, useEffect } from "react";
import { Bell, Check, Info, Sparkles, CreditCard, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslations } from "next-intl";

// Định nghĩa kiểu dữ liệu cho thông báo
type NotificationType = "system" | "payment" | "ai";

interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  time: string;
  read: boolean;
}

// Mock Data (Thực tế bạn sẽ lấy từ API/Store)
const MOCK_NOTIFICATIONS: Notification[] = [
  {
    id: "1",
    type: "ai",
    title: "Video Generated",
    message: "Video 'Cyberpunk City' của bạn đã tạo xong.",
    time: "2m ago",
    read: false,
  },
  {
    id: "2",
    type: "payment",
    title: "Payment Successful",
    message: "Bạn đã nạp thành công 5000 Credits.",
    time: "1h ago",
    read: false,
  },
  {
    id: "3",
    type: "system",
    title: "Maintenance",
    message: "Hệ thống bảo trì vào 00:00 tối nay.",
    time: "1d ago",
    read: true,
  },
];

export default function NotificationMenu() {
  const t = useTranslations("header.notifications");
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] =
    useState<Notification[]>(MOCK_NOTIFICATIONS);
  const menuRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const removeNotification = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const getIcon = (type: NotificationType) => {
    switch (type) {
      case "ai":
        return <Sparkles size={16} className="text-purple-400" />;
      case "payment":
        return <CreditCard size={16} className="text-emerald-400" />;
      default:
        return <Info size={16} className="text-blue-400" />;
    }
  };

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`cursor-pointer relative p-2.5 rounded-full transition-all group border ${
          isOpen
            ? "bg-zinc-800 border-white/20 text-white"
            : "bg-zinc-900/50 hover:bg-zinc-800 border-white/10 text-zinc-400 hover:text-white"
        }`}
      >
        <Bell className="w-5 h-5 transition-colors" />
        {unreadCount > 0 && (
          <div className="absolute -top-1 -right-1 w-5 h-5 bg-[#ff4d4d] text-white text-[10px] font-bold flex items-center justify-center rounded-full shadow-sm">
            {unreadCount > 9 ? "9+" : unreadCount}
          </div>
        )}
      </button>

      {/* DROPDOWN MENU */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="absolute right-0 mt-3 w-80 md:w-96 bg-[var(--surface)] border border-white/10 rounded-2xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.8)] overflow-hidden z-[100] origin-top-right backdrop-blur-xl ring-1 ring-white/5"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/5 bg-white/[0.02]">
              <h3 className="text-sm font-bold text-white">{t("title")}</h3>
              {unreadCount > 0 && (
                <button
                  onClick={markAllAsRead}
                  className="text-[10px] font-bold text-cyan-400 hover:text-cyan-300 transition-colors uppercase tracking-wider flex items-center gap-1"
                >
                  <Check size={12} /> {t("mark_all_read")}
                </button>
              )}
            </div>

            {/* List */}
            <div className="max-h-[350px] overflow-y-auto custom-scrollbar p-2 space-y-1">
              {notifications.length === 0 ? (
                <div className="py-8 text-center flex flex-col items-center gap-3">
                  <Bell size={32} className="text-zinc-700" />
                  <p className="text-xs text-zinc-300">{t("empty")}</p>
                </div>
              ) : (
                notifications.map((item) => (
                  <div
                    key={item.id}
                    className={`relative group flex gap-3 p-3 rounded-xl transition-all cursor-pointer ${
                      item.read
                        ? "hover:bg-white/5 bg-transparent"
                        : "bg-zinc-800/40 hover:bg-zinc-800/60 border border-white/5"
                    }`}
                  >
                    {/* Icon Box */}
                    <div
                      className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center border border-white/5 ${
                        item.read ? "bg-zinc-800" : "bg-zinc-700"
                      }`}
                    >
                      {getIcon(item.type)}
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start mb-0.5">
                        <span
                          className={`text-xs font-bold truncate pr-4 ${
                            item.read ? "text-zinc-400" : "text-white"
                          }`}
                        >
                          {item.title}
                        </span>
                        <span className="text-[10px] text-zinc-300 shrink-0 whitespace-nowrap">
                          {item.time}
                        </span>
                      </div>
                      <p className="text-[11px] text-zinc-400 leading-relaxed line-clamp-2">
                        {item.message}
                      </p>
                    </div>

                    {/* Unread Indicator */}
                    {!item.read && (
                      <div className="absolute top-4 right-3 w-1.5 h-1.5 rounded-full bg-cyan-500 shadow-[0_0_8px_rgba(6,182,212,0.5)]" />
                    )}

                    {/* Delete Button (Show on Hover) */}
                    <button
                      onClick={(e) => removeNotification(item.id, e)}
                      className="absolute bottom-2 right-2 p-1 text-zinc-600 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X size={12} />
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            <div className="p-2 border-t border-white/5 bg-zinc-900/50 text-center">
              <button className="text-[11px] font-medium text-zinc-300 hover:text-white transition-colors w-full py-1">
                {t("view_all")}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
