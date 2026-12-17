"use client";

import React, { ReactNode } from "react";
import { Link, usePathname, useRouter } from "@/i18n/navigation";

interface SidebarItemProps {
  icon: ReactNode;
  label: string;
  shortLabel?: string;
  collapsed: boolean;
  active?: boolean;
  href?: string;
  onClick?: () => void;
  id?: string; // Thêm id để xác định target khi push sang /app
}

const SidebarItem = React.memo(({
  icon,
  label,
  shortLabel,
  collapsed,
  active = false,
  href,
  onClick,
  id,
}: SidebarItemProps) => {
  const pathname = usePathname();
  const router = useRouter();

  // Kiểm tra xem có đang ở trang App hay không (loại bỏ locale)
  const isAppPage = pathname === "/app" || pathname.startsWith("/app/");

  // Debug để anh kiểm tra giá trị thực tế trên console server/client
  // console.log("Current Clean Pathname:", pathname);

  const handlePress = (e: React.MouseEvent) => {
    // Nếu có ID (tức là một tính năng Studio) và KHÔNG phải đang ở trang App
    if (id && !isAppPage) {
      e.preventDefault();
      // Điều hướng tuyệt đối về /app kèm target
      router.push(`/app?target=${id}`);
      return;
    }

    if (onClick) onClick();
  };

  // --- PHẦN 1: LOGIC CHO combinedClasses ---
  let combinedClasses = `cursor-pointer w-full flex items-center transition-all group rounded-xl ${
    active
      ? "bg-zinc-800/80 text-cyan-400 ring-1 ring-white/10"
      : "text-zinc-200 hover:bg-white/5 hover:text-cyan-400"
  } `;

  if (isAppPage) {
    combinedClasses += collapsed
      ? "flex-col justify-center py-3 px-1 gap-1"
      : "flex-row gap-3 p-2.5";
  } else {
    combinedClasses +=
      "justify-center lg:justify-start p-3 lg:p-2.5 lg:gap-3 flex-row";
  }

  // --- PHẦN 2: LOGIC CHO HIỂN THỊ TEXT ---
  const renderText = () => {
    if (isAppPage) {
      const displayText = collapsed ? shortLabel || label : label;
      return (
        <span
          className={
            collapsed
              ? "text-[10px] font-bold tracking-tight text-center leading-tight break-words max-w-full"
              : "text-[13px] font-medium"
          }
        >
          {displayText}
        </span>
      );
    } else {
      return (
        <span className="hidden lg:block text-[13px] font-medium whitespace-nowrap overflow-hidden">
          {label}
        </span>
      );
    }
  };

  const content = (
    <>
      <div
        className={`flex-shrink-0 ${
          active
            ? "text-cyan-400"
            : isAppPage
              ? "group-hover:text-zinc-200 transition-colors"
              : "group-hover:text-cyan-400 transition-colors"
        }`}
        aria-hidden="true"
      >
        {icon}
      </div>
      {renderText()}
    </>
  );

  // Nếu có href (dùng cho các link trang tĩnh như Home, Explore)
  if (href && isAppPage) {
    return (
      <Link 
        href={href} 
        onClick={onClick} 
        className={combinedClasses}
        aria-label={label}
        aria-current={active ? "page" : undefined}
      >
        {content}
      </Link>
    );
  }

  // Mặc định trả về button để xử lý logic handlePress linh hoạt
  return (
    <button 
      onClick={handlePress} 
      className={combinedClasses} 
      type="button"
      aria-label={label}
      aria-current={active ? "page" : undefined}
    >
      {content}
    </button>
  );
});

SidebarItem.displayName = "SidebarItem";

export default SidebarItem;
