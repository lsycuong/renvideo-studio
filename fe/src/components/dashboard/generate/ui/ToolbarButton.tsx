import React from "react";
import { ChevronDown } from "lucide-react";

interface ToolbarButtonProps {
  icon?: React.ReactNode;
  text?: string;
  hasDropdown?: boolean;
  className?: string;
  active?: boolean;
  onClick?: (e: React.MouseEvent) => void;
  children?: React.ReactNode;
  buttonRef?: React.RefObject<HTMLButtonElement | null>;
}

export const ToolbarButton: React.FC<ToolbarButtonProps> = ({
  icon,
  text,
  hasDropdown = false,
  className = "",
  active = false,
  onClick,
  children,
  buttonRef,
}) => {
  return (
    <div className="relative inline-block">
      <button
        ref={buttonRef}
        type="button"
        onClick={onClick}
        className={`
          flex items-center gap-2 cursor-pointer px-3 py-1.5 rounded-lg text-xs font-medium transition-all
          border border-transparent hover:border-white/10 hover:bg-white/5 whitespace-nowrap
          ${active ? "text-[#ff4d8d] bg-[#2a1d2e] border-[#ff4d8d]/20" : "text-gray-300 bg-[#2b2b30]"}
          ${className}
        `}
      >
        {icon && <span className="w-4 h-4">{icon}</span>}
        {text && <span>{text}</span>}
        {hasDropdown && <ChevronDown size={10} className="ml-1 opacity-60" />}
      </button>
      {children}
    </div>
  );
};
