import type { Locale } from "@/i18n/routing";
import type { ImageKey } from "./images";

export type Localized<T = string> = Record<Locale, T>;

export const CATEGORIES = ["expedition", "cultural", "escape", "retreat"] as const;
export type Category = (typeof CATEGORIES)[number];

export type DestinationId =
  | "morocco" | "chile" | "japan" | "italy" | "maldives" | "indonesia" | "switzerland";

export type PackageId =
  | "sahara-beyond" | "edge-of-patagonia" | "whispers-of-japan" | "essence-of-italy"
  | "italian-riviera" | "island-of-serenity" | "bali-unwind" | "alpine-stillness";

export interface PackageBase {
  id: PackageId;
  destination: DestinationId;
  category: Category;
  days: number;
  priceUsd: number;
  groupMin: number;
  groupMax: number;
  image: ImageKey;
}

export interface PackageText {
  name: string;
  place: string;
  short: string;
  description: string;
  highlights: string[];
  itinerary: { title: string; text: string }[];
  accommodation: string;
  transport: string;
  included: string[];
  excluded: string[];
}

export type ArticleId = "sahara" | "kyoto" | "riviera" | "patagonia" | "alps" | "bali";

export interface ArticleBase {
  id: ArticleId;
  date: string;
  minutes: number;
  image: ImageKey;
}

export interface ArticleText {
  title: string;
  intro: string;
  category: string;
  body: { heading?: string; paragraphs: string[] }[];
}

export interface ImageView {
  src: string;
  alt: string;
  position?: string;
}
