import React, { useRef, useEffect } from "react";
import { motion } from "framer-motion";

interface DropdownMenuProps {
  children: React.ReactNode;
  onClose: () => void;
  anchorRef: React.RefObject<HTMLElement | null>;
  width?: string;
}

export const DropdownMenu: React.FC<DropdownMenuProps> = ({
  children,
  onClose,
  anchorRef,
  width = "min-w-[180px]",
}) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        ref.current &&
        !ref.current.contains(target) &&
        anchorRef.current &&
        !anchorRef.current.contains(target)
      ) {
        onClose();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [onClose, anchorRef]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 5, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 5, scale: 0.95 }}
      className={`absolute top-full left-0 mt-2 z-50 bg-[#1e1e24] border border-white/10 rounded-xl shadow-2xl p-2 ${width} max-h-[300px] overflow-y-auto custom-scrollbar`}
    >
      {children}
    </motion.div>
  );
};
