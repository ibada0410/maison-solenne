/**
 * The motion contract. Every animation in the site — Framer Motion, GSAP, or a
 * bare CSS transition — draws its timing from here so the whole thing moves as
 * one hand. Mirrors the custom properties in globals.css.
 */

export const EASE_LUX = [0.16, 1, 0.3, 1] as const; // expo-out — the house easing
export const EASE_INOUT = [0.65, 0, 0.35, 1] as const;
export const EASE_LUX_CSS = "cubic-bezier(0.16, 1, 0.3, 1)";

export const DUR = {
  fast: 0.4,
  base: 0.8,
  slow: 1.2,
  cine: 1.8,
} as const;

export const STAGGER = {
  tight: 0.05,
  base: 0.09,
  loose: 0.14,
} as const;

/** Standard reveal used by Framer Motion sections. */
export const revealVariants = {
  hidden: { opacity: 0, y: 26 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: DUR.slow, ease: EASE_LUX },
  },
} as const;

/** Line-by-line headline mask. */
export const lineMaskVariants = {
  hidden: { y: "110%" },
  show: (i: number) => ({
    y: "0%",
    transition: { duration: DUR.base, ease: EASE_LUX, delay: 0.06 * i },
  }),
} as const;

/** Route transition — a fast ink wipe, content behind it crossfading. */
export const pageWipe = {
  initial: { opacity: 0 },
  enter: { opacity: 1, transition: { duration: DUR.base, ease: EASE_LUX } },
  exit: { opacity: 0, transition: { duration: DUR.fast, ease: EASE_INOUT } },
} as const;
