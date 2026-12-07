import { ClipboardList, HeartPulse, Stethoscope, type LucideIcon } from "lucide-react";
import type { SituationSlug } from "../content/data.ts";

/**
 * Each patient situation has its own colour, used from the home page cards
 * through the hero, accents and the skeleton – so people always know where they are.
 * (Full class names are written out so Tailwind picks them up.)
 */
export type Tone = {
  icon: LucideIcon;
  /** Hex for SVG strokes (body map). */
  hex: string;
  text: string;
  bg: string;
  tint: string;
  /** Left-edge accent on cards. */
  edge: string;
};

export const SITUATION_TONE: Record<SituationSlug, Tone> = {
  "mam-diagnozu": { icon: Stethoscope, hex: "#2b4fa3", text: "text-dx", bg: "bg-dx", tint: "bg-dx-tint", edge: "border-l-dx" },
  "pred-operaci": { icon: ClipboardList, hex: "#8f5407", text: "text-pre", bg: "bg-pre", tint: "bg-pre-tint", edge: "border-l-pre" },
  "po-operaci": { icon: HeartPulse, hex: "#26683f", text: "text-post", bg: "bg-post", tint: "bg-post-tint", edge: "border-l-post" },
};

/** Neutral pages (O mně, Kontakt…). */
export const BRAND_TONE: Tone = {
  icon: Stethoscope,
  hex: "#0e6b66",
  text: "text-brand",
  bg: "bg-brand",
  tint: "bg-brand-tint",
  edge: "border-l-brand",
};
