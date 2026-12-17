// src/components/generate/uploadZone.tsx
import { motion } from "framer-motion";
import { ChangeEvent, useRef } from "react";

interface UploadZoneProps {
  icon: any;
  label?: string;
  accept: string;
  onFileSelect: (file: File) => void;
  isLoading?: boolean;
  isMini?: boolean;
  className?: string;
}

export const UploadZone = ({
  icon: Icon,
  label,
  accept,
  onFileSelect,
  isLoading = false,
  isMini = false,
  className = "",
}: UploadZoneProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onFileSelect(file);
      e.target.value = "";
    }
  };

  const handleZoneClick = () => {
    if (!isLoading && fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className={`overflow-hidden h-full w-full ${className}`}
    >
      <div
        onClick={handleZoneClick}
        className={`w-full h-full border border-dashed rounded-xl transition-all cursor-pointer group flex flex-col items-center justify-center relative overflow-hidden 
          ${
            isMini
              ? "border-white/10 bg-white/5"
              : "min-h-[100px] border-white/20 bg-white/5"
          } 
          hover:bg-white/10`}
      >
        {isLoading && (
          <div className="absolute inset-0 z-20 bg-black/60 flex items-center justify-center">
            <div className="w-5 h-5 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        )}

        <div className="absolute inset-0 bg-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />

        <div
          className={`${
            isMini ? "p-1.5 mb-1" : "p-3 mb-2"
          } rounded-full bg-zinc-900 border border-white/10 group-hover:scale-110 group-hover:border-cyan-500/50 transition-all relative z-10`}
        >
          <Icon
            size={isMini ? 14 : 20}
            className="text-zinc-400 group-hover:text-cyan-400"
          />
        </div>

        {label && (
          <p
            className={`${
              isMini ? "text-[8px]" : "text-xs"
            } font-bold text-zinc-300 group-hover:text-white uppercase tracking-wider relative z-10 text-center px-1 leading-tight`}
          >
            {label}
          </p>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept={accept}
          onChange={handleChange}
          disabled={isLoading}
          className="hidden"
        />
      </div>
    </motion.div>
  );
};
