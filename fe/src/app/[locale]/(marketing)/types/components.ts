// app/types/components.ts
import { LucideIcon } from "lucide-react";

export interface FeatureItem {
  icon: LucideIcon;
  title: string;
  description: string;
  gradient: string;
  link: string;
  stats: string;
  color: string;
}

export interface PlanItem {
  name: string;
  price: string;
  description: string;
  gradient: string;
  features: string[];
  cta: string;
  popular: boolean;
  credits: string;
  badge?: string;
}

export interface TestimonialItem {
  name: string;
  role: string;
  company: string;
  content: string;
  avatar: string;
  rating: number;
  videoUrl?: string;
}

export interface UseCaseItem {
  title: string;
  industry: string;
  description: string;
  icon: LucideIcon;
  gradient: string;
  features: string[];
  example: string;
}
