"use client";

import { Link } from "@/i18n/navigation";

interface MenuLinkProps {
  icon: React.ReactNode;
  label: string;
  color?: string;
  bold?: boolean;
  href?: string;
}

export default function MenuLink({
  icon,
  label,
  color = "text-zinc-300",
  bold = false,
  href = "#",
}: MenuLinkProps) {
  return (
    <Link
      href={href}
      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-white/5 transition-all group ${color} hover:text-white`}
    >
      <span className="group-hover:scale-110 transition-transform duration-200">
        {icon}
      </span>
      <span className={`text-sm ${bold ? "font-bold" : "font-semibold"}`}>
        {label}
      </span>
    </Link>
  );
}
