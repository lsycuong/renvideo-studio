// src/constants/index.ts

export const API_BASE = process.env.NEXT_PUBLIC_URL_BACKEND;
export const API_ASSET = process.env.NEXT_PUBLIC_URL_ASSET;

export const APP_ROUTES = {
  HOME: "/app",
  HISTORY: "/my-creations",
  PROFILE: "/profile",
  SETTINGS: "/settings",
  REFERRAL: "/refer",
  PRICING: "/pricing",
};

export const FALLBACK_AVATAR = "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix";

export const POLLING_INTERVAL = 5000;
