import Image from "next/image";
import { getImage } from "@/content/images";
import { cn } from "@/lib/utils";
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

const DARK_HINTS = ["hero", "nocturne", "solstice", "craft", "campaign", "atelier", "grey-spinel"];

function toneFor(slot: string, override: ArtworkProps["tone"]): "dark" | "light" {
  if (override && override !== "auto") return override;
  return DARK_HINTS.some((h) => slot.includes(h)) ? "dark" : "light";
}

/**
 * Every photograph in the site goes through here. When the manifest has a real
 * file it renders an optimised next/image; until then, a struck placeholder.
 * The parent element sizes and positions this — Artwork always fills it.
 */
export function Artwork({ slot, sizes = "100vw", priority, className, tone = "auto", brief }: ArtworkProps) {
  const entry = getImage(slot);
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
