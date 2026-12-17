export type MediaKind = "video" | "image" | "audio";

export interface MediaItem {
  id: string;
  name: string;
  type: MediaKind;
  url: string;
  duration: number;
  thumbnail?: string;
}

export interface ClipEffects {
  brightness: number;
  contrast: number;
  saturate: number;
  opacity: number;
}

export interface TimelineClip {
  id: string;
  mediaId: string;
  name: string;
  type: MediaKind;
  url: string;
  trackIndex: number;
  startTime: number;
  duration: number;
  trimStart: number;
  effects: ClipEffects;
}

export interface StoryboardPanel {
  id: string;
  title: string;
  prompt: string;
  imageUrl?: string;
  videoUrl?: string;
  status: "idle" | "generating" | "done" | "error";
}

export type StudioTab =
  | "create"
  | "library"
  | "panels"
  | "effects"
  | "details"
  | "config";

export interface StudioConfig {
  aspectRatio: "16:9" | "9:16" | "1:1";
  resolution: "720p" | "1080p";
  fps: 24 | 30 | 60;
}
