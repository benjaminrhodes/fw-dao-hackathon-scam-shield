import {
  Phone,
  Mail,
  MessageSquare,
  Globe,
  Home,
  Heart,
  TrendingUp,
  Building2,
  Monitor,
  Fingerprint,
  type LucideIcon,
} from "lucide-react";
import type { ScamCategory } from "@/lib/types";

export interface CategoryMeta {
  icon: LucideIcon;
  label: string;
}

export const CATEGORY_META: Record<ScamCategory, CategoryMeta> = {
  phone: { icon: Phone, label: "Phone" },
  email: { icon: Mail, label: "Email" },
  text: { icon: MessageSquare, label: "Text" },
  online: { icon: Globe, label: "Online" },
  doorToDoor: { icon: Home, label: "Door to Door" },
  romance: { icon: Heart, label: "Romance" },
  investment: { icon: TrendingUp, label: "Investment" },
  government: { icon: Building2, label: "Government" },
  tech_support: { icon: Monitor, label: "Tech Support" },
  identity_theft: { icon: Fingerprint, label: "Identity Theft" },
};

export function getCategoryMeta(category: ScamCategory): CategoryMeta {
  return CATEGORY_META[category];
}

export const ALL_CATEGORIES: ScamCategory[] = Object.keys(
  CATEGORY_META
) as ScamCategory[];
