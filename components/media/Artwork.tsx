"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";
import { useImageManifest } from "@/lib/images/ImageManifestContext";
import { resolveImage, toneFor } from "@/lib/images/manifest";
import { PlaceholderArt } from "./PlaceholderArt";
import styles from "./Artwork.module.css";

type ArtworkProps = {
  slot: string;
  /** next/image sizes hint; ignored for placeholders. */
  sizes?: string;
  priority?: boolean;
  className?: string;
  /** Force the placeholder ground; default derives from the slot. */
  tone?: "auto" | "dark" | "light";
  /** Show the small struck art-direction label in a corner. */
  brief?: boolean;
};

/**
 * Every photograph in the site goes through here. Resolves its slot against the
 * live image manifest (Supabase, via context) with the committed seed as
 * fallback: a real file renders an optimised next/image, otherwise a struck
 * placeholder. The parent element sizes and positions this — Artwork fills it.
 */
export function Artwork({ slot, sizes = "100vw", priority, className, tone = "auto", brief }: ArtworkProps) {
  const manifest = useImageManifest();
  const entry = resolveImage(manifest, slot);
  const resolvedTone = toneFor(slot, tone);

  return (
    <span className={cn(styles.wrap, className)} data-tone={resolvedTone}>
      {entry.src ? (
        <Image
          src={entry.src}
          alt={entry.alt}
          fill
          sizes={sizes}
          priority={priority}
          className={styles.img}
        />
      ) : (
        <PlaceholderArt slot={slot} tone={resolvedTone} />
      )}
      {brief && !entry.src ? (
        <span className={styles.brief} aria-hidden>
          {entry.alt}
        </span>
      ) : null}
    </span>
  );
}
