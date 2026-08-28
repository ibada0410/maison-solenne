import { clsx, type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

/**
 * Prices are held as integer PKR. Displayed grouped, no decimals, no symbol
 * crowding the number — "PKR 480,000", the way a boutique writes it.
 */
export function formatPrice(pkr: number): string {
  return `PKR ${new Intl.NumberFormat("en-PK").format(Math.round(pkr))}`;
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^\p{Letter}\p{Number}]+/gu, "-")
    .replace(/^-+|-+$/g, "");
}

/** Clamp a number to a range. */
export function clamp(n: number, min: number, max: number): number {
  return Math.min(Math.max(n, min), max);
}

/** Linear interpolation — used by the cursor and light effects. */
export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/** Two-digit index the house uses for ordered pieces: 1 -> "01". */
export function ordinal(n: number): string {
  return String(n).padStart(2, "0");
}
