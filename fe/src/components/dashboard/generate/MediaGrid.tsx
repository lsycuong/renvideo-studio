"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Loader2 } from "lucide-react";

interface MediaGridProps {
  uploadedImages: string[];
  maxImages: number;
  handleRemoveImage: (index: number) => void;
  handleUploadClick: (e: React.MouseEvent) => void;
  imageUploadLoading: boolean;
  generationMode: string;
  onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  fileInputRef: React.RefObject<HTMLInputElement | null>;
  getFullImageUrl: (url: string) => string;
}

export const MediaGrid: React.FC<MediaGridProps> = ({
  uploadedImages,
  maxImages,
  handleRemoveImage,
  handleUploadClick,
  imageUploadLoading,
  generationMode,
  onFileChange,
  fileInputRef,
  getFullImageUrl,
}) => {
  return (
    <div className="flex flex-wrap gap-4 min-h-[140px]">
      <AnimatePresence mode="popLayout">
        {uploadedImages.map((img, index) => (
          <motion.div
            key={`${img}-${index}`}
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{
              opacity: 0,
              scale: 0.5,
              transition: { duration: 0.2 },
            }}
            whileHover={{ y: -5 }}
            className="w-28 h-28 rounded-2xl relative overflow-hidden ring-2 ring-white/5 shadow-xl group/img"
          >
            <img
              src={getFullImageUrl(img)}
              alt="preview"
              className="w-full h-full object-cover transition-transform duration-500 group-hover/img:scale-110"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center">
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  handleRemoveImage(index);
                }}
                className="p-2 bg-red-500 rounded-full text-white shadow-lg transform hover:scale-110 active:scale-95 transition-all"
              >
                <X size={16} />
              </button>
            </div>
            {generationMode === "reference" && (
              <div className="absolute bottom-2 left-2 px-2 py-0.5 bg-indigo-600/90 backdrop-blur-md rounded-md text-[9px] font-black uppercase tracking-wider text-white">
                Ref {index + 1}
              </div>
            )}
          </motion.div>
        ))}
      </AnimatePresence>

      {uploadedImages.length < maxImages && (
        <motion.div
          whileHover={{
            scale: 1.02,
            backgroundColor: "rgba(255,255,255,0.03)",
          }}
          whileTap={{ scale: 0.98 }}
          onClick={handleUploadClick}
          className={`w-28 h-28 rounded-2xl border-2 border-dashed flex flex-col items-center justify-center cursor-pointer transition-all shrink-0 relative overflow-hidden
            ${generationMode === "reference" ? "border-cyan-500/40 bg-cyan-500/5" : "border-white/10 bg-white/5"}
          `}
        >
          {imageUploadLoading ? (
            <Loader2 className="animate-spin text-cyan-500" size={24} />
          ) : (
            <>
              <div className="p-3 bg-white/5 rounded-full mb-2 group-hover:bg-white/10 transition-colors">
                <Plus
                  size={24}
                  className="text-gray-400 group-hover:text-white"
                />
              </div>
              <span className="text-[10px] font-bold text-gray-500 uppercase tracking-tight">
                {generationMode === "reference"
                  ? `Ref (${uploadedImages.length}/${maxImages})`
                  : "Add Image"}
              </span>
            </>
          )}
          <input
            ref={fileInputRef}
            type="file"
            className="hidden"
            accept="image/*"
            onChange={onFileChange}
            onClick={(e) => e.stopPropagation()}
          />
        </motion.div>
      )}
    </div>
  );
};
