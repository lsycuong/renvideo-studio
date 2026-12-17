// app/types/index.ts
export interface User {
  id: string;
  email: string;
  fullName: string;
  avatar?: string;
  credits: number;
  plan: "free" | "creator" | "pro";
}

export interface VideoProject {
  id: string;
  title: string;
  description: string;
  type: "text-to-video" | "image-to-video" | "ai-avatar" | "reference";
  status: "processing" | "completed" | "failed";
  duration: number;
  thumbnail: string;
  createdAt: Date;
  prompt?: string;
  settings: VideoSettings;
}

export interface VideoSettings {
  resolution: "720p" | "1080p" | "4k";
  aspectRatio: "16:9" | "9:16" | "1:1" | "4:5";
  style: "realistic" | "animated" | "cinematic" | "minimal";
  music?: string;
  voiceover?: string;
  subtitles: boolean;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: number;
  billing: "monthly" | "yearly";
  features: string[];
  credits: number;
  limits: {
    maxVideoLength: number;
    maxResolution: string;
    maxProjects: number;
  };
}
