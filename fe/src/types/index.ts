// src/types/index.ts

export interface User {
  id: string | number;
  email: string;
  username: string;
  avatar?: string;
  tokens?: number;
  credits?: number;
  tier?: "free" | "lite" | "pro" | "starter";
  createdAt?: string;
}

export interface HistoryVideo {
  id: string | number;
  task_id?: string;
  url?: string;
  cover_url?: string;
  model?: string;
  prompt?: string;
  generate?: any;
  duration: string;
  size: string;
  type: "video" | "image" | "effect";
  status?: string;
  createdAt: number;
}

export interface PlanFeature {
  text: string;
  included: boolean;
  highlight?: boolean;
}

export interface PricingPlan {
  id: string;
  name: string;
  tagline: string;
  price: string;
  period: string;
  description: string;
  color: string;
  borderColor: string;
  textColor: string;
  features: PlanFeature[];
  cta: string;
  popular: boolean;
  badge: string | null;
  limit?: string;
  icon: any; // React Element
  savings?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  icon: any;
}
