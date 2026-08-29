import type { ImageManifest, ImageSlot } from "@/content/types";
import seed from "@/content/seed/images.json";

/**
 * Client-safe image resolution. The live manifest comes from Supabase via
 * <ImageManifestProvider>; this seed is the build-time baseline and the
 * fallback when the provider hasn't loaded (or Supabase isn't connected).
 */
export const SEED_MANIFEST = seed as unknown as ImageManifest;

const FALLBACK: ImageSlot = {
  src: null,
  alt: "Maison Solenne",
  note: "No manifest entry.",
  aspect: "landscape",
};

export function resolveImage(manifest: ImageManifest | null, slot: string): ImageSlot {
  return manifest?.[slot] ?? SEED_MANIFEST[slot] ?? FALLBACK;
}

const DARK_HINTS = ["hero", "nocturne", "solstice", "craft", "campaign", "atelier", "grey-spinel"];

export function toneFor(slot: string, override?: "auto" | "dark" | "light"): "dark" | "light" {
  if (override && override !== "auto") return override;
  return DARK_HINTS.some((h) => slot.includes(h)) ? "dark" : "light";
}
