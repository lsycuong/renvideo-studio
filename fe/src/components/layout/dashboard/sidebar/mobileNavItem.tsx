import { ReactNode } from "react";
import { Link } from "@/i18n/navigation";

interface MobileNavItemProps {
  icon: ReactNode;
  label: string;
  active?: boolean;
  href?: string;
  onClick?: () => void;
}

export default function MobileNavItem({
  icon,
  label,
  active,
  href,
  onClick,
}: MobileNavItemProps) {
  const baseClasses = `w-full flex items-center gap-3 p-3 rounded-xl transition-all cursor-pointer ${
    active
      ? "bg-zinc-800 text-white ring-1 ring-white/10"
      : "text-zinc-300 hover:text-white hover:bg-white/5"
  }`;

  const content = (
    <>
      <div className={active ? "text-cyan-400" : ""}>{icon}</div>
      <span className="text-sm font-semibold">{label}</span>
    </>
  );

  if (href) {
    return (
      <Link href={href} onClick={onClick} className={baseClasses}>
        {content}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={baseClasses}>
      {content}
    </button>
  );
}
