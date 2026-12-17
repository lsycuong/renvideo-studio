"use client";

import { Sparkles, BookOpen, X, Construction } from "lucide-react"; // Import thêm icon
import SelectModel from "./selectorModel";
import { HistoryVideo } from "@/types";
import { useVideoGeneration } from "@/hooks/useVideoGeneration";
import FormHeader from "./formHeader";
import FormInputArea from "./formInputArea";
import FormSettings from "./formSettings";
import FormFooter from "./formFooter";
import { useRef, useEffect, useState } from "react";
import { useAuthStore } from "@/stores/authStore";
import { useFormStore } from "@/stores/formStore";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

// --- CẤU HÌNH HƯỚNG DẪN (Nên tách ra file constants) ---
const GUIDE_STEPS: Record<string, { title: string; steps: string[] }> = {
  text2video: {
    title: "Text to Video Guide",
    steps: [
      "Enter a detailed description of the video you want to create in the Prompt box.",
      "Choose an aspect ratio (16:9, 9:16...) that fits your target platform.",
      "Select your desired visual style.",
      "Click 'Generate' and wait for the result.",
    ],
  },
  img2video: {
    title: "Image to Video Guide",
    steps: [
      "Upload a high-quality image as the starting frame.",
      "Describe the action or motion you want to happen in the image.",
      "Adjust motion parameters if available.",
      "Click 'Generate' to bring the static image to life.",
    ],
  },
  mimic: {
    title: "Motion Sync (Mimic) Guide",
    steps: [
      "Step 1: Upload a 'Motion Reference Video' (source video with the dance or action).",
      "Step 2: Upload 'Character Images' (1-7 photos) of the subject to animate.",
      "Step 3: Enable 'Keep original audio' if you want to preserve the source track.",
      "Step 4: Click Generate to watch your character perform the motion.",
    ],
  },
  "one-click-mv": {
    title: "AI Music Video Guide",
    steps: [
      "Step 1: Upload an audio file (song or voice track) between 10s and 180s.",
      "Step 2: Upload reference images (style/model, up to 7 images) to set the MV look.",
      "Step 3: The pipeline automatically syncs visuals to the audio rhythm.",
      "Note: Higher-resolution reference images yield cleaner MV output.",
    ],
  },
  replace: {
    title: "Video Replace Guide",
    steps: [
      "Step 1: Upload the source video.",
      "Step 2: Enter the target object name to replace (e.g., 'white shirt').",
      "Step 3: Upload an image of the replacement object.",
      "The pipeline tracks and replaces the target object across the video.",
    ],
  },
};

export default function Form() {
  const setIsProcessing = useFormStore((state) => state.setIsProcessing);
  const setActiveTab = useFormStore((state) => state.setActiveTab);
  const searchParams = useSearchParams();
  const initialTaskId = searchParams.get("taskId");

  const onSuccess = (newItem: HistoryVideo) => {
    if (window.innerWidth < 1024) {
      setActiveTab("history");
    }
  };

  const onError = () => {
    if (window.innerWidth < 1024) {
      setActiveTab("create");
    }
  };

  const handleSetProcessing = (status: boolean) => {
    setIsProcessing(status);
    if (status && window.innerWidth < 1024) {
      setActiveTab("history");
    }
  };
  const {
    activeConfig,
    models,
    currentModel,
    totalCredits,
    activeResConfig,
    codeError,
    selectedModel,
    prompt,
    uploadedImages,
    imageUploadLoading,
    resolution,
    duration,
    selectedRatio,
    selectedStyle,
    bgm,
    voiceEnabled,
    isLoading,
    setSelectedModel,
    setPrompt,
    setUploadedImages,
    handleRemoveImage,
    generationType,
    isImageGeneration,
    isVideoGeneration,
    setResolution,
    setDuration,
    setSelectedRatio,
    setSelectedStyle,
    setBgm,
    setVoiceEnabled,
    handleImageUpload,
    handleGenerateClick,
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
  } = useVideoGeneration(handleSetProcessing, onSuccess, onError, initialTaskId);

  const getProfile = useAuthStore((state) => state.getProfile);
  const isGenerateDisabled =
    isLoading || (activeConfig.inputs.text && !prompt.trim());
  const errorRef = useRef<HTMLDivElement>(null);
  const hideModelSelector = ["one-click-mv", "mimic", "ad-one-click"].includes(
    generationType,
  );

  // [NEW] State cho Guide Modal
  const [showGuide, setShowGuide] = useState(false);

  // Lấy data hướng dẫn hiện tại, fallback về text2video nếu không tìm thấy
  const currentGuide = GUIDE_STEPS[generationType] || GUIDE_STEPS["text2video"];

  useEffect(() => {
    if (codeError && errorRef.current) {
      const timer = setTimeout(() => {
        errorRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
      }, 100);
      getProfile();
      return () => clearTimeout(timer);
    }
  }, [codeError]);
  if (generationType === "under_development") {
    return (
      <div className="lg:h-[calc(100vh-95px)] bg-[var(--background)] border border-white/10 rounded-3xl flex items-center justify-center relative overflow-hidden">
        {/* Background Effect */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-500/5 blur-[100px] rounded-full pointer-events-none" />

        <div className="flex flex-col items-center gap-6 text-center z-10 p-6 max-w-md">
          <div className="relative">
            <div className="absolute inset-0 bg-cyan-500/20 blur-xl rounded-full" />
            <div className="relative w-20 h-20 bg-zinc-900 border border-white/10 rounded-2xl flex items-center justify-center shadow-2xl">
              <Construction className="text-cyan-400" size={40} />
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-white tracking-tight">
              Feature in development
            </h3>
            <p className="text-zinc-400 text-sm leading-relaxed">
              We are working hard to improve this tool to provide the best
              experience. Please check back later!
            </p>
          </div>

          <div className="px-4 py-2 bg-white/5 border border-white/10 rounded-full">
            <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
              Coming Soon
            </span>
          </div>
        </div>
      </div>
    );
  }
  if (!models || models.length === 0 || !currentModel) {
    return (
      <div className="lg:h-[calc(100vh-95px)] bg-[var(--background)] border border-white/10 rounded-3xl flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="relative">
            <div className="w-12 h-12 border-4 border-cyan-500/10 border-t-cyan-500 rounded-full animate-spin"></div>
            <Sparkles className="absolute inset-0 m-auto w-5 h-5 text-cyan-500 animate-pulse" />
          </div>
          <div className="text-center">
            <p className="text-zinc-200 text-sm font-black uppercase tracking-[0.2em]">
              Initializing Engine
            </p>
            <p className="text-zinc-300 text-[10px] mt-1 uppercase tracking-widest font-bold">
              Syncing configuration from server...
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="lg:h-[calc(100vh-95px)] bg-[var(--background)] border border-white/10 rounded-3xl flex flex-col overflow-hidden shadow-[0_0_50px_-12px_rgba(0,0,0,0.5)] relative">
      <div className="flex-1 overflow-y-auto custom-scrollbar p-5 space-y-8 pt-4">
        {/* [MODIFIED] Header Area với nút Hướng dẫn */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <FormHeader activeConfig={activeConfig} />
          </div>

          <button
            onClick={() => setShowGuide(true)}
            className="group cursor-pointer flex items-center gap-2 px-3 py-1.5 bg-zinc-900/50 hover:bg-cyan-500/10 border border-white/10 hover:border-cyan-500/50 rounded-full transition-all mt-1"
          >
            <BookOpen
              size={14}
              className="text-zinc-400 group-hover:text-cyan-400 transition-colors"
            />
            <span className="text-[10px] font-bold text-zinc-400 group-hover:text-cyan-400 uppercase tracking-wider hidden sm:block">
              Guide
            </span>
          </button>
        </div>

        {!hideModelSelector && (
          <SelectModel
            value={selectedModel}
            onChange={setSelectedModel}
            models={models}
          />
        )}

        <FormInputArea
          activeConfig={activeConfig}
          prompt={prompt}
          setPrompt={setPrompt}
          uploadedImages={uploadedImages}
          setUploadedImages={setUploadedImages}
          imageUploadLoading={imageUploadLoading}
          handleImageUpload={handleImageUpload}
          handleRemoveImage={handleRemoveImage}
          generationType={generationType}
          uploadedVideo={uploadedVideo}
          videoUploadLoading={videoUploadLoading}
          handleVideoUpload={handleVideoUpload}
          targetObject={targetObject}
          setTargetObject={setTargetObject}
          setUploadedVideo={setUploadedVideo}
          uploadedAudio={uploadedAudio}
          audioUploadLoading={audioUploadLoading}
          handleAudioUpload={handleAudioUpload}
          setUploadedAudio={setUploadedAudio}
        />

        <FormSettings
          activeConfig={activeConfig}
          currentModel={currentModel}
          selectedRatio={selectedRatio}
          setSelectedRatio={setSelectedRatio}
          duration={duration}
          setDuration={setDuration}
          resolution={resolution}
          setResolution={setResolution}
          activeResConfig={activeResConfig}
          selectedStyle={selectedStyle}
          setSelectedStyle={setSelectedStyle}
          bgm={bgm}
          setBgm={setBgm}
          voiceEnabled={voiceEnabled}
          setVoiceEnabled={setVoiceEnabled}
          generationType={generationType}
          isImageGeneration={isImageGeneration}
          isVideoGeneration={isVideoGeneration}
        />

        {codeError && (
          <div
            ref={errorRef}
            className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-xs font-bold animate-pulse"
          >
            {codeError}
          </div>
        )}
      </div>

      <FormFooter
        totalCredits={totalCredits}
        currentModelName={currentModel.name}
        resolution={resolution}
        duration={duration}
        isLoading={isLoading}
        isGenerateDisabled={isGenerateDisabled}
        handleGenerateClick={handleGenerateClick}
      />

      {/* --- GUIDE MODAL (OVERLAY) --- */}
      <AnimatePresence>
        {showGuide && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-6"
            onClick={() => setShowGuide(false)} // Click ra ngoài để đóng
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()} // Chặn click xuyên
              className="w-full max-w-md bg-[#18181b] border border-white/10 rounded-3xl shadow-2xl overflow-hidden"
            >
              {/* Modal Header */}
              <div className="p-5 border-b border-white/10 flex items-center justify-between bg-white/5">
                <div className="flex items-center gap-2">
                  <Sparkles className="text-cyan-400" size={18} />
                  <h3 className="font-bold text-zinc-100 text-sm uppercase tracking-wider">
                    {currentGuide?.title || "User Guide"}
                  </h3>
                </div>
                <button
                  onClick={() => setShowGuide(false)}
                  className="p-1.5 cursor-pointer hover:bg-white/10 rounded-full transition-colors text-zinc-400 hover:text-white"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 space-y-4">
                {currentGuide?.steps.map((step, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-[10px] font-bold text-cyan-400">
                      {index + 1}
                    </div>
                    <p className="text-sm text-zinc-300 leading-relaxed">
                      {step}
                    </p>
                  </div>
                ))}
              </div>

              {/* Modal Footer */}
              <div className="p-5 border-t border-white/10 bg-black/20 text-center">
                <button
                  onClick={() => setShowGuide(false)}
                  className="w-full cursor-pointer py-3 bg-white text-black font-bold rounded-xl text-sm hover:bg-zinc-200 transition-colors"
                >
                  Got it, let&apos;s start!
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
