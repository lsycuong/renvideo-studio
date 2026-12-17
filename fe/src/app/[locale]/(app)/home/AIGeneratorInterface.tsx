"use client";

import React, { useState, useRef, useEffect } from "react";
import { useVideoGeneration } from "@/hooks/useVideoGeneration";
import { HistoryVideo } from "@/types";
import { useFormStore } from "@/stores/formStore";
import { TabSelector } from "@/components/dashboard/generate/TabSelector";
import { MediaGrid } from "@/components/dashboard/generate/MediaGrid";
import { PromptInput } from "@/components/dashboard/generate/PromptInput";
import { GeneratorToolbar } from "@/components/dashboard/generate/GeneratorToolbar";
import { Suggestions } from "@/components/dashboard/generate/Suggestions";
import { API_ASSET } from "@/constants";

interface AIGeneratorInterfaceProps {
  setIsProcessing: (state: boolean) => void;
  onSuccess: (newItem: HistoryVideo) => void;
  onError: () => void;
  initialTaskId?: string | null;
  onTaskCreated?: (taskId: string) => void;
}

export default function AIGeneratorInterface({
  setIsProcessing,
  onSuccess,
  onError,
  initialTaskId,
  onTaskCreated,
}: AIGeneratorInterfaceProps) {
  const setActiveFeature = useFormStore((state) => state.setActiveFeature);
  const activeFeature = useFormStore((state) => state.activeFeature);

  const [activeTab, setActiveTab] = useState<"video" | "image">("video");
  const [generationMode, setGenerationMode] = useState<"standard" | "reference">("standard");
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const modeBtnRef = useRef<HTMLButtonElement>(null);
  const modelBtnRef = useRef<HTMLButtonElement>(null);
  const unifiedBtnRef = useRef<HTMLButtonElement>(null);
  const ratioBtnRef = useRef<HTMLButtonElement>(null);
  const resBtnRef = useRef<HTMLButtonElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const {
    prompt,
    setPrompt,
    handleGenerateClick,
    isLoading,
    uploadedImages,
    setUploadedImages,
    handleImageUpload,
    handleRemoveImage,
    imageUploadLoading,
    totalCredits,
    models,
    selectedModel,
    setSelectedModel,
    currentModel,
    duration,
    setDuration,
    selectedRatio,
    setSelectedRatio,
    resolution,
    setResolution,
    activeResConfig,
  } = useVideoGeneration(
    setIsProcessing,
    onSuccess,
    onError,
    initialTaskId,
    onTaskCreated,
  );

  useEffect(() => {
    if (activeTab === "video") {
      setActiveFeature(
        generationMode === "reference"
          ? "ref2vid"
          : uploadedImages.length > 0
            ? "img2vid"
            : "text2vid",
      );
    } else {
      setActiveFeature(uploadedImages.length > 0 ? "img2img" : "text2img");
    }
  }, [generationMode, uploadedImages.length, activeTab, setActiveFeature]);

  const maxImages = activeTab === "video" && generationMode === "reference" ? 3 : 1;

  const handleTabChange = (tab: "video" | "image") => {
    setActiveTab(tab);
    setGenerationMode("standard");
    setOpenDropdown(null);
    if (tab === "image" && uploadedImages.length > 1) {
      setUploadedImages([uploadedImages[0]]);
    }
  };

  const handleModeChange = (mode: "standard" | "reference") => {
    setGenerationMode(mode);
    setOpenDropdown(null);
    if (mode === "standard" && uploadedImages.length > 1) {
      setUploadedImages([uploadedImages[0]]);
    }
  };

  const handleUploadClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    fileInputRef.current?.click();
  };

  const onFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      await handleImageUpload(file);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const getFullImageUrl = (url: string) =>
    url.startsWith("http") ? url : `${API_ASSET}${url}`;

  const onStartGeneration = async (e: React.MouseEvent) => {
    e.preventDefault();
    const taskId = await handleGenerateClick();
    if (taskId && onTaskCreated) {
      onTaskCreated(taskId);
    }
  };

  return (
    <div
      className="flex flex-col items-center justify-center font-sans w-full mx-auto relative px-2 sm:px-0"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="w-full relative z-10">
        <TabSelector activeTab={activeTab} handleTabChange={handleTabChange} />

        <div className="group bg-[#16161a] backdrop-blur-2xl rounded-3xl rounded-tl-none p-3 border border-white/10 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] transition-all duration-500 hover:border-white/20">
          <div className="flex flex-col gap-5">
            <MediaGrid
              uploadedImages={uploadedImages}
              maxImages={maxImages}
              handleRemoveImage={handleRemoveImage}
              handleUploadClick={handleUploadClick}
              imageUploadLoading={imageUploadLoading}
              generationMode={generationMode}
              onFileChange={onFileChange}
              fileInputRef={fileInputRef}
              getFullImageUrl={getFullImageUrl}
            />

            <PromptInput
              prompt={prompt}
              setPrompt={setPrompt}
              activeFeature={activeFeature}
              activeTab={activeTab}
            />

            <GeneratorToolbar
              activeTab={activeTab}
              generationMode={generationMode}
              handleModeChange={handleModeChange}
              openDropdown={openDropdown}
              setOpenDropdown={setOpenDropdown}
              modeBtnRef={modeBtnRef}
              modelBtnRef={modelBtnRef}
              unifiedBtnRef={unifiedBtnRef}
              ratioBtnRef={ratioBtnRef}
              resBtnRef={resBtnRef}
              currentModel={currentModel}
              models={models}
              selectedModel={selectedModel}
              setSelectedModel={setSelectedModel}
              duration={duration}
              setDuration={setDuration}
              selectedRatio={selectedRatio}
              setSelectedRatio={setSelectedRatio}
              resolution={resolution}
              setResolution={setResolution}
              activeResConfig={activeResConfig}
              totalCredits={totalCredits}
              isLoading={isLoading}
              onStartGeneration={onStartGeneration}
              generateDisabled={isLoading || (!prompt.trim() && uploadedImages.length === 0)}
            />
          </div>
        </div>

        <Suggestions setPrompt={setPrompt} />
      </div>
    </div>
  );
}
