// src/components/generate/formInputArea.tsx
import {
  Wand2,
  Image as ImageIcon,
  Languages,
  Sparkles,
  X,
  Video as VideoIcon,
  ScanFace,
  Music,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { UploadZone } from "./uploadZone";
import { recentPrompts } from "@/constants/aspect";
import { useState } from "react";
import { useTranslations } from "next-intl";

const API_BASE = process.env.NEXT_PUBLIC_URL_BACKEND;

interface FormInputAreaProps {
  activeConfig: any;
  prompt: string;
  setPrompt: (v: string) => void;
  uploadedImages: string[];
  setUploadedImages: (v: string[]) => void;
  imageUploadLoading: boolean;
  handleImageUpload: (file: File) => void;
  handleRemoveImage?: (index: number) => void;
  generationType?: string;
  // Video Props
  uploadedVideo?: string | null;
  videoUploadLoading?: boolean;
  handleVideoUpload?: (file: File) => void;
  targetObject?: string;
  setTargetObject?: (v: string) => void;
  setUploadedVideo?: (v: string | null) => void;
  // Audio Props
  uploadedAudio?: string | null;
  audioUploadLoading?: boolean;
  handleAudioUpload?: (file: File) => void;
  setUploadedAudio?: (v: string | null) => void;
}

export default function FormInputArea({
  activeConfig,
  prompt,
  setPrompt,
  uploadedImages,
  imageUploadLoading,
  handleImageUpload,
  handleRemoveImage,
  generationType,
  uploadedVideo,
  videoUploadLoading,
  handleVideoUpload,
  targetObject,
  setTargetObject,
  setUploadedVideo,
  uploadedAudio,
  audioUploadLoading,
  handleAudioUpload,
  setUploadedAudio,
}: FormInputAreaProps) {
  const t = useTranslations("studio.generate");
  const [isFocused, setIsFocused] = useState(false);

  // 1. Xác định logis hiển thị
  const showVideoUpload =
    generationType === "replace" || generationType === "mimic";
  const showAudioUpload = generationType === "one-click-mv";
  const showTargetObject = generationType === "replace";

  // 2. Cấu hình số lượng ảnh
  let maxImages = 1;
  if (generationType === "reference2video") maxImages = 3;
  if (
    generationType &&
    ["one-click-mv", "mimic", "ad-one-click"].includes(generationType)
  )
    maxImages = 7;

  const slots = Array.from({ length: maxImages });

  // 3. Cấu hình Grid
  let gridClass = "grid-cols-1";
  if (maxImages === 3) gridClass = "grid-cols-3";
  if (maxImages > 3) gridClass = "grid-cols-4";

  const getImageSectionTitle = () => {
    if (generationType === "one-click-mv") return "Style / Model Images";
    if (generationType === "mimic") return "Character Images";
    if (generationType === "replace") return "Replacement Image";
    if (generationType === "ad-one-click") return "Product Images";
    return t("source_image");
  };
  return (
    <section className="relative z-10 space-y-6">
      {/* --- A. SECTION VIDEO UPLOAD --- */}
      {showVideoUpload && (
        <div className="space-y-2">
          <div className="flex items-center gap-2 mb-1">
            <VideoIcon size={14} className="text-cyan-400" />
            <h2 className="font-bold text-[11px] text-zinc-300 uppercase tracking-widest">
              {generationType === "mimic"
                ? "Video Chuyển Động Mẫu"
                : "Video Gốc"}
            </h2>
          </div>

          <div className="h-48 w-full">
            {uploadedVideo ? (
              <div className="relative w-full h-full rounded-xl overflow-hidden border border-cyan-500/30 bg-black/40 group">
                <video
                  src={
                    uploadedVideo.startsWith("http")
                      ? uploadedVideo
                      : `${API_BASE}${uploadedVideo}`
                  }
                  className="w-full h-full object-cover"
                  controls
                />
                <button
                  onClick={() => setUploadedVideo && setUploadedVideo(null)}
                  className="absolute top-2 right-2 p-1.5 bg-black/60 rounded-full hover:bg-red-500/80 transition-colors border border-white/10"
                >
                  <X size={14} className="text-white" />
                </button>
              </div>
            ) : (
              <UploadZone
                icon={VideoIcon}
                label={
                  generationType === "mimic"
                    ? "Upload Motion Video"
                    : "Upload Source Video"
                }
                accept="video/mp4, video/mov, video/webm"
                onFileSelect={(file) =>
                  handleVideoUpload && handleVideoUpload(file)
                }
                isLoading={videoUploadLoading}
                className="h-full"
              />
            )}
          </div>
        </div>
      )}

      {/* --- B. SECTION AUDIO UPLOAD --- */}
      {showAudioUpload && (
        <div className="space-y-2">
          <div className="flex items-center gap-2 mb-2">
            <Music size={14} className="text-pink-400" />
            <h2 className="font-bold text-[11px] text-zinc-300 uppercase tracking-widest">
              File Âm Nhạc (10s - 180s)
            </h2>
          </div>
          <div className="min-h-[110px] w-full">
            {uploadedAudio ? (
              <div className="relative w-full h-full rounded-xl border border-pink-500/30 bg-zinc-900/50 flex items-center justify-center gap-3 px-4 py-3 overflow-hidden">
                <div className="p-3 bg-pink-500/20 rounded-full shrink-0">
                  <Music size={24} className="text-pink-400 animate-pulse" />
                </div>

                <div className="flex-1 min-w-0 flex flex-col justify-center gap-1">
                  <p className="text-[10px] text-zinc-400 uppercase font-bold truncate">
                    Audio Uploaded
                  </p>
                  <audio
                    controls
                    src={
                      uploadedAudio.startsWith("http")
                        ? uploadedAudio
                        : `${API_BASE}${uploadedAudio}`
                    }
                    className="h-8 w-full opacity-90"
                  />
                </div>

                <button
                  onClick={() => setUploadedAudio && setUploadedAudio(null)}
                  className="p-1.5 bg-zinc-800 rounded-full hover:bg-red-500/80 border border-white/10 shrink-0 self-start mt-1"
                >
                  <X size={14} className="text-white" />
                </button>
              </div>
            ) : (
              <UploadZone
                icon={Music}
                label="Upload Music File (MP3, WAV)"
                accept="audio/mp3, audio/wav, audio/mpeg"
                onFileSelect={(f) => handleAudioUpload && handleAudioUpload(f)}
                isLoading={audioUploadLoading}
                className="h-full"
              />
            )}
          </div>
        </div>
      )}

      {/* --- C. SECTION TARGET OBJECT (REPLACE ONLY) --- */}
      {showTargetObject && (
        <div className="space-y-2">
          <div className="flex items-center gap-2 mb-1">
            <ScanFace size={14} className="text-pink-400" />
            <h2 className="font-bold text-[11px] text-zinc-300 uppercase tracking-widest">
              Vật thể cần thay (Object)
            </h2>
          </div>
          <input
            value={targetObject}
            onChange={(e) => setTargetObject && setTargetObject(e.target.value)}
            placeholder="Ví dụ: white t-shirt, black car..."
            className="w-full bg-[var(--surface)] border border-white/10 focus:border-pink-500/50 rounded-xl px-4 py-3 text-sm text-zinc-200 outline-none transition-all placeholder:text-zinc-600"
          />
        </div>
      )}

      {/* --- D. SECTION IMAGE UPLOAD (DYNAMIC GRID) --- */}
      {activeConfig.inputs.image && (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ImageIcon size={14} className="text-green-400" />
              <h2 className="font-bold text-[11px] text-zinc-300 uppercase tracking-widest">
                {getImageSectionTitle()}
              </h2>
            </div>
            {maxImages > 1 && (
              <span className="text-[10px] font-mono text-zinc-500">
                {uploadedImages.length}/{maxImages}
              </span>
            )}
          </div>

          <AnimatePresence mode="popLayout">
            <div className={`grid gap-3 ${gridClass}`}>
              {slots.map((_, idx) => {
                const imgUrl = uploadedImages[idx];
                const hasImage = !!imgUrl;

                // [FIX] Container cha chịu trách nhiệm tạo khung tỷ lệ
                const containerClass =
                  maxImages === 1
                    ? "h-40 w-full"
                    : maxImages === 3
                      ? "aspect-[3/4] w-full"
                      : "aspect-square w-full";

                return (
                  <div key={idx} className={`relative group ${containerClass}`}>
                    {/* [FIX] Thẻ div con bọc Absolute để ép nội dung không bao giờ vượt khung */}
                    <div className="absolute inset-0">
                      {hasImage ? (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="w-full h-full relative rounded-xl overflow-hidden border border-green-500/30 bg-black/40"
                        >
                          <img
                            src={
                              imgUrl.startsWith("http")
                                ? imgUrl
                                : `${API_BASE}${imgUrl}`
                            }
                            alt={`Ref ${idx}`}
                            className="w-full h-full object-cover"
                          />
                          <button
                            onClick={() =>
                              handleRemoveImage && handleRemoveImage(idx)
                            }
                            className="absolute top-1.5 right-1.5 p-1 bg-black/60 rounded-full hover:bg-red-500/80 transition-colors border border-white/10 z-20"
                          >
                            <X size={12} className="text-white" />
                          </button>
                          {maxImages > 1 && (
                            <div className="absolute bottom-1.5 left-1.5 px-2 py-0.5 bg-black/60 rounded-md text-[9px] text-zinc-300 font-bold border border-white/5">
                              #{idx + 1}
                            </div>
                          )}
                        </motion.div>
                      ) : (
                        <UploadZone
                          icon={ImageIcon}
                          label={maxImages === 1 ? getImageSectionTitle() : ""}
                          accept="image/*"
                          onFileSelect={handleImageUpload}
                          isLoading={
                            imageUploadLoading && idx === uploadedImages.length
                          }
                          isMini={maxImages > 1}
                          className="h-full w-full"
                        />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </AnimatePresence>
        </div>
      )}

      {/* --- E. SECTION PROMPT (TEXT) --- */}
      {activeConfig.inputs.text && (
        <motion.div layout className="space-y-2 pt-2">
          {/* ... (Giữ nguyên phần prompt) */}
          <div className="flex justify-between items-center mb-1">
            <div className="flex items-center gap-2">
              <Wand2 size={14} className="text-zinc-500" />
              <h2 className="font-bold text-[11px] text-zinc-500 uppercase tracking-widest">
                {t("text_prompt")}
              </h2>
            </div>
            <button className="group flex items-center gap-1.5 px-2 py-1 bg-zinc-900/50 border border-white/5 rounded-md hover:border-cyan-500/30 transition-all">
              <Languages
                size={10}
                className="text-zinc-300 group-hover:text-cyan-400"
              />
              <span className="text-[9px] font-bold text-zinc-400 uppercase group-hover:text-white">
                {t("translate")}
              </span>
            </button>
          </div>

          <div
            className={`relative group bg-gradient-to-b transition-all duration-300 p-[1px] rounded-2xl ${
              isFocused
                ? "from-cyan-400/60"
                : "from-white/5 hover:from-white/10"
            } to-transparent`}
          >
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              placeholder={t("prompt_placeholder", {
                title: activeConfig.title || "video",
              })}
              className="w-full h-32 bg-[var(--surface)] border-none outline-none focus:ring-0 rounded-[15px] p-4 text-sm lg:text-[15px] leading-relaxed transition-all resize-none placeholder:text-zinc-500 text-zinc-200"
            />
            {/* ... */}
          </div>
          {/* ... Recent prompts ... */}
          <div className="grid grid-cols-2 gap-2 mt-4">
            {recentPrompts.slice(0, 4).map((sample: string, idx: number) => (
              <button
                key={idx}
                onClick={() => setPrompt(sample)}
                className="group px-3 py-2.5 cursor-pointer text-[10px] bg-zinc-900/50 text-zinc-300 hover:text-cyan-300 border border-white/10 hover:border-cyan-500/20 rounded-xl transition-all flex items-center gap-2 w-full min-w-0"
              >
                <Sparkles
                  size={10}
                  className="shrink-0 opacity-0 group-hover:opacity-100 transition-opacity text-cyan-400"
                />
                <span className="truncate text-left flex-1">{sample}</span>
              </button>
            ))}
          </div>
        </motion.div>
      )}
    </section>
  );
}
