"use client";

import { useSyncExternalStore } from "react";

/**
 * Read a media query without an effect or a hydration flash. `serverValue` is
 * what the server assumes (and the first client render, to match).
 */
export function useMediaQuery(query: string, serverValue = false): boolean {
  return useSyncExternalStore(
    (cb) => {
      if (typeof window === "undefined") return () => {};
      const mq = window.matchMedia(query);
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => window.matchMedia(query).matches,
    () => serverValue,
  );
}
