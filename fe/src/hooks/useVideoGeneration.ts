"use client";

import { useState, useEffect, useMemo } from "react";
import { useFormStore } from "@/stores/formStore";
import { useAuthStore } from "@/stores/authStore";
import { authFetch } from "@/services/authFetch";
import { useFeatures } from "@/hooks/useFeatures";
import { HistoryVideo } from "@/types";
import { useFileUpload } from "@/hooks/useFileUpload";
import { useModelConfigs } from "@/hooks/useModelConfigs";
import { useTaskLifecycle } from "@/hooks/useTaskLifecycle";
import { API_ASSET } from "@/constants";

/**
 * useVideoGeneration Hook
 * Orchestrates the video and image generation process by coordinating file uploads, 
 * model configurations, and task lifecycle management.
 */
export const useVideoGeneration = (
  setIsProcessing: (state: boolean) => void,
  onSuccess: (newItem: HistoryVideo) => void,
  onError: () => void,
  initialTaskId: string | null = null,
  onTaskCreated?: (taskId: string) => void,
) => {
  const user = useAuthStore((state) => state.user);
  const openAuthModal = useAuthStore((state) => state.openAuthModal);
  const openSubModal = useAuthStore((state) => state.openSubModal);
  const updateLocalProfile = useAuthStore((state) => state.updateLocalProfile);
  const getProfile = useAuthStore((state) => state.getProfile);
  const selectedVoiceId = useAuthStore((state) => state.selectedVoiceId);
  const activeFeature = useFormStore((state) => state.activeFeature);

  const { getFeature } = useFeatures();
  const target = activeFeature || "text2vid";
  const activeConfig = getFeature(target);

  const generationType = useMemo(() => {
    const mapping: Record<string, string> = {
      "ai-mv": "one-click-mv",
      mimic: "mimic",
      "ad-film": "ad-one-click",
      ref2vid: "reference2video",
      replace: "replace",
      text2img: "text2image",
      img2img: "image2image",
      text2vid: "text2video",
      img2vid: "img2video",
    };
    if (mapping[target]) return mapping[target];
    if (["animation", "effects-img", "effects"].includes(target))
      return "under_development";
    if (activeConfig?.mode === "image")
      return activeConfig.inputs?.image ? "image2image" : "text2image";
    if (activeConfig?.mode === "video" && activeConfig.inputs?.image)
      return "img2video";
    return "under_development";
  }, [target, activeConfig]);

  const isImageGeneration = useMemo(
    () => generationType === "text2image" || generationType === "image2image",
    [generationType],
  );
  const isVideoGeneration = useMemo(
    () => !isImageGeneration && generationType !== "replace",
    [isImageGeneration, generationType],
  );

  // --- STATE ---
  const [resolution, setResolution] = useState("1080p");
  const [prompt, setPrompt] = useState("");
  const [selectedRatio, setSelectedRatio] = useState("16:9");
  const [selectedStyle, setSelectedStyle] = useState("general");
  const [duration, setDuration] = useState(4);
  const [bgm, setBgm] = useState(true);
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [isLoading, setLoading] = useState(false);
  const [targetObject, setTargetObject] = useState("");

  // Sub-hooks
  const fileUpload = useFileUpload(generationType);
  const modelConfig = useModelConfigs(
    generationType,
    isImageGeneration,
    duration,
    resolution,
  );
  const taskLifecycle = useTaskLifecycle(
    isImageGeneration,
    resolution,
    onSuccess,
    onError,
    setIsProcessing,
    getProfile,
    initialTaskId,
  );

  useEffect(() => {
    if (!modelConfig.currentModel) return;

    if (!isImageGeneration && modelConfig.currentModel.durations) {
      if (!modelConfig.currentModel.durations.includes(duration))
        setDuration(modelConfig.currentModel.durations[0]);
    }

    if (
      modelConfig.currentModel.aspectRatios &&
      !modelConfig.currentModel.aspectRatios.includes(selectedRatio)
    )
      setSelectedRatio("16:9");

    const modelStyles = modelConfig.currentModel?.style || ["general"];
    if (!modelStyles.includes(selectedStyle)) setSelectedStyle(modelStyles[0]);
  }, [modelConfig.selectedModel, modelConfig.currentModel, isImageGeneration, duration, selectedRatio, selectedStyle]);

  useEffect(() => {
    if (
      modelConfig.activeResConfig &&
      !modelConfig.activeResConfig.available.includes(resolution)
    ) {
      setResolution(modelConfig.activeResConfig.default);
    }
  }, [modelConfig.activeResConfig, resolution]);

  const cleanupAndReset = () => {
    setLoading(false);
    setIsProcessing(false);
    taskLifecycle.setTaskId(null);
  };

  const handleError = (msg: string) => {
    fileUpload.setError(msg);
    setIsProcessing(false);
    setLoading(false);
    onError();
  };

  const handleGenerateClick = async () => {
    if (generationType === "under_development") {
      handleError("Feature under development!");
      return;
    }
    if (!user) {
      openAuthModal();
      return;
    }
    if (modelConfig.totalCredits > user.credits) {
      openSubModal();
      return;
    }

    fileUpload.setError("");
    setLoading(true);
    setIsProcessing(true);

    const getFullImageUrl = (url: string) => url.startsWith("http") ? url : `${API_ASSET}${url}`;
    const fullImageUrls = fileUpload.uploadedImages.map(getFullImageUrl);

    let endpoint = "";
    let payload: any = {};

    if (generationType === "one-click-mv") {
      endpoint = "/generate/video/one-click-mv";
      if (!fileUpload.uploadedAudio) {
        handleError("Please upload audio!");
        cleanupAndReset();
        return;
      }
      if (fullImageUrls.length === 0) {
        handleError("Please select at least one image!");
        cleanupAndReset();
        return;
      }
      payload = {
        images: fullImageUrls,
        audio_url: fileUpload.uploadedAudio.startsWith("http")
          ? fileUpload.uploadedAudio
          : `${API_ASSET}${fileUpload.uploadedAudio}`,
        prompt: prompt,
        resolution: resolution,
        subtitle: true,
      };
    } else if (generationType === "mimic") {
      endpoint = "/generate/video/mimic";
      if (!fileUpload.uploadedVideo) {
        handleError("Please upload base video!");
        cleanupAndReset();
        return;
      }
      if (fullImageUrls.length === 0) {
        handleError("Please upload character image!");
        cleanupAndReset();
        return;
      }
      payload = {
        video_url: fileUpload.uploadedVideo.startsWith("http")
          ? fileUpload.uploadedVideo
          : `${API_ASSET}${fileUpload.uploadedVideo}`,
        images: fullImageUrls,
        prompt: prompt,
        resolution: resolution,
        aspect_ratio: selectedRatio,
        remove_audio: !bgm,
      };
    } else if (generationType === "ad-one-click") {
      endpoint = "/generate/video/ad-one-click";
      if (fullImageUrls.length === 0) {
        handleError("Please upload product images!");
        cleanupAndReset();
        return;
      }
      payload = {
        images: fullImageUrls,
        prompt: prompt,
        resolution: resolution,
        aspect_ratio: selectedRatio,
        duration: duration,
      };
    } else if (generationType === "replace") {
      endpoint = "/generate/video/replace";
      if (
        !fileUpload.uploadedVideo ||
        !targetObject.trim() ||
        fileUpload.uploadedImages.length === 0
      ) {
        handleError("Please fill all replace fields.");
        cleanupAndReset();
        return;
      }
      payload = {
        video_url: fileUpload.uploadedVideo.startsWith("http")
          ? fileUpload.uploadedVideo
          : `${API_ASSET}${fileUpload.uploadedVideo}`,
        object: targetObject,
        image: fullImageUrls[0],
        prompt: prompt || "",
        start_from: 0,
      };
    } else if (isImageGeneration) {
      payload.model = modelConfig.selectedModel;
      payload.prompt = prompt;
      payload.resolution = resolution;
      payload.aspect_ratio = selectedRatio;
      payload.seed = Math.floor(Math.random() * 1000000);

      if (generationType === "text2image") {
        endpoint = "/generate/image/text2img";
        payload.images = [];
      } else {
        endpoint = "/generate/image/img2img";
        if (fullImageUrls.length === 0) {
          handleError("Please upload sample image!");
          cleanupAndReset();
          return;
        }
        payload.images = fullImageUrls;
      }
    } else {
      if (generationType === "img2video")
        endpoint = "/generate/video/img2video";
      else if (generationType === "reference2video")
        endpoint = "/generate/video/reference2video";
      else endpoint = "/generate/video/text2video";

      payload = {
        model: modelConfig.selectedModel,
        prompt: prompt,
        resolution: resolution,
        duration: duration,
        seed: Math.floor(Math.random() * 1000000),
        movement_amplitude: "auto",
      };

      if (generationType !== "text2video") {
        if (fullImageUrls.length === 0) {
          handleError("Please upload an image!");
          cleanupAndReset();
          return;
        }
        if (generationType === "img2video") {
          payload.images = [fullImageUrls[0]];
          payload.audio = bgm;
          if (payload.audio && selectedVoiceId)
            payload.voice_id = selectedVoiceId;
        } else if (generationType === "reference2video") {
          payload.images = fullImageUrls;
          payload.bgm = bgm;
        }
      } else {
        payload.aspect_ratio = selectedRatio;
        payload.style = selectedStyle;
        payload.bgm = bgm;
      }
    }

    try {
      const res = await authFetch(endpoint, { method: "POST", body: payload });
      const data = await res.json();

      if (data?.response?.task_id) {
        const newTaskId = data.response.task_id;
        updateLocalProfile({
          credits: user.credits - modelConfig.totalCredits,
        });

        if (data.response.status === "success" && data.response.url) {
          onSuccess({
            id: Date.now(),
            url: data.response.url,
            duration: isImageGeneration ? "Image" : "Video",
            size: resolution,
            type: isImageGeneration ? "image" : "video",
            createdAt: Date.now(),
          });
          getProfile();
          cleanupAndReset();
          return newTaskId;
        }

        taskLifecycle.setTaskId(newTaskId);
        if (onTaskCreated) onTaskCreated(newTaskId);
        return newTaskId;
      } else {
        handleError(data.message || data.msg || "Failed to get Task ID");
        cleanupAndReset();
        return null;
      }
    } catch (e: any) {
      console.error(e);
      handleError(e.message || "Server connection error");
      cleanupAndReset();
      return null;
    }
  };

  return {
    ...fileUpload,
    ...modelConfig,
    ...taskLifecycle,
    activeConfig,
    prompt,
    setPrompt,
    resolution,
    setResolution,
    duration,
    setDuration,
    selectedRatio,
    setSelectedRatio,
    selectedStyle,
    setSelectedStyle,
    bgm,
    setBgm,
    voiceEnabled,
    setVoiceEnabled,
    isLoading,
    generationType,
    targetObject,
    setTargetObject,
    handleGenerateClick,
    codeError: fileUpload.error || taskLifecycle.codeError,
    isImageGeneration,
    isVideoGeneration,
  };
};
