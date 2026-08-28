import { Bodoni_Moda, Fraunces, Hanken_Grotesk } from "next/font/google";

/**
 * Type system for Maison Solenne. All three are variable fonts, self-hosted by
 * next/font at build time (no runtime request to Google) with a size-adjusted
 * fallback baked in.
 *
 * - display  : Bodoni Moda   — the didone voice of the house. Used at scale.
 * - editorial: Fraunces       — running serif for quotes, captions, journal copy.
 * - sans     : Hanken Grotesk — navigation, labels, product data, every control.
 */

export const display = Bodoni_Moda({
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
  variable: "--font-display",
});

export const editorial = Fraunces({
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
  variable: "--font-editorial",
});

export const sans = Hanken_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

export const fontVariables = `${display.variable} ${editorial.variable} ${sans.variable}`;
