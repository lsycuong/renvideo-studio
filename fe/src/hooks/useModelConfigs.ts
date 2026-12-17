"use client";

import { useState, useEffect, useMemo } from "react";
import { fetchModelsConfig, calculateTotalCredits, ModelConfig } from "@/constants/models";

/**
 * useModelConfigs Hook
 * Manages model configuration fetching and credit calculation.
 */
export const useModelConfigs = (
  generationType: string,
  isImageGeneration: boolean,
  duration: number,
  resolution: string
) => {
  const [models, setModels] = useState<ModelConfig[]>([]);
  const [selectedModel, setSelectedModel] = useState("");

  useEffect(() => {
    const loadConfig = async () => {
      let typeParam: any = "text2video";
      if (isImageGeneration) typeParam = "reference2image";
      else if (
        ["img2video", "reference2video", "replace", "one-click-mv", "mimic", "ad-one-click"].includes(generationType)
      ) {
        typeParam = generationType;
      }
      const data = await fetchModelsConfig(typeParam);
      setModels(data);
      if (data.length > 0) setSelectedModel(data[0].id);
    };
    loadConfig();
  }, [generationType, isImageGeneration]);

  const currentModel = useMemo(
    () => models.find((m) => m.id === selectedModel) || models[0],
    [models, selectedModel],
  );

  const totalCredits = useMemo(() => {
    if (!models.length || !selectedModel) return 0;
    return calculateTotalCredits(models, selectedModel, duration, resolution);
  }, [models, selectedModel, duration, resolution]);

  const activeResConfig = useMemo(() => {
    if (!currentModel) return null;

    if (isImageGeneration) {
      const availableRes = currentModel.resolutions || Object.keys(currentModel.pricing || {});
      return {
        default: availableRes[0] || "1080p",
        available: availableRes,
      };
    }

    if (!currentModel.resolutionsByDuration) return null;

    // Use a safer cast for the record lookup
    const durationKey = duration.toString();
    const configs = currentModel.resolutionsByDuration as Record<string, any>;

    return configs[durationKey] || configs.default || null;
  }, [currentModel, duration, isImageGeneration]);

  return {
    models,
    setModels,
    selectedModel,
    setSelectedModel,
    currentModel,
    totalCredits,
    activeResConfig,
  };
};
