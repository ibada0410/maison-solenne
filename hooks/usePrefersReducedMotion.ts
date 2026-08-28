"use client";

import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

const getSnapshot = () => window.matchMedia(QUERY).matches;

/** Server render assumes the calm path; the client corrects on first commit. */
const getServerSnapshot = () => true;

/**
 * True when the visitor has asked their system to reduce motion. Every
 * cinematic behaviour (Lenis, scroll-scrub, cursor light, magnetic pull)
 * checks this and stands down.
 */
export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
