import { authFetch } from "@/services/authFetch";

export interface ModelConfig {
  id: string;
  name: string;
  quality?: string;
  speed?: string;
  isPro?: boolean;
  style?: string[];
  description: string;
  durations?: number[];
  aspectRatios?: string[];
  credits?: number;
  pricing?: any;
  pricingByDuration?: any;
  resolutions?: string[];
  resolutionsByDuration?: {
    [key: string]: {
      default: string;
      available: string[];
    };
  };
}

const modelsCache: Record<string, ModelConfig[]> = {
  text2video: [],
  img2video: [],
  reference2video: [],
  reference2image: [],
  replace: [],
  template: [],
  story: [],
  "one-click-mv": [],
  mimic: [],
  "ad-one-click": [],
};

export const fetchModelsConfig = async (
  type:
    | "text2video"
    | "img2video"
    | "reference2video"
    | "replace"
    | "template"
    | "story"
    | "reference2image"
    | "one-click-mv"
    | "mimic"
    | "ad-one-click" = "text2video"
): Promise<ModelConfig[]> => {
  try {
    if (modelsCache[type as string]?.length > 0)
      return modelsCache[type as string];

    const res = await authFetch(`/generate/tasks/config?type=${type}`);
    // Simplified error handling to match enterprise standards
    const data = await res.json();
    modelsCache[type as string] = data;
    return data;
  } catch (error) {
    console.error("[FetchModelsConfig Error]:", error);
    return [];
  }
};

export const calculateTotalCredits = (
  models: ModelConfig[],
  modelId: string,
  duration: number,
  resolution: string
): number => {
  const model = models.find((m) => m.id === modelId);
  if (!model) return 0;

  if (model.credits !== undefined) {
    if (!model.pricing && !model.pricingByDuration) return model.credits;
  }

  if (model.pricing && model.pricing[resolution]?.fixed) {
    return model.pricing[resolution].fixed;
  }

  if (modelId.includes("viduq2")) {
    const config = model.pricing?.[resolution];
    if (!config) return 0;
    if (config.base !== undefined) {
      return config.base + config.perSec * duration;
    }
    return 0;
  }

  if (modelId.includes("viduq1")) {
    return (
      model.pricing?.[resolution]?.fixed || model.pricing?.["1080p"]?.fixed || 0
    );
  }

  if (modelId === "vidu1.5" || modelId === "vidu2.0") {
    const durationMap = model.pricingByDuration?.[duration.toString()];
    return durationMap ? durationMap[resolution] || 0 : 0;
  }

  return model.credits ?? 0;
};
