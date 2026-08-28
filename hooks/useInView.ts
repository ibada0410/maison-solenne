"use client";

import { useEffect, useRef, useState } from "react";

type Options = {
  /** Fraction of the element visible before it counts as in view. */
  threshold?: number;
  /** Nudge the trigger line up from the viewport bottom. */
  rootMargin?: string;
  /** Fire once and disconnect (default) or keep toggling. */
  once?: boolean;
};

/**
 * Reports when an element scrolls into view. State is only ever set from the
 * observer callback, never synchronously in the effect. Elements start at
 * `.u-reveal` (opacity 0); the `@media (scripting: none)` fallback in
 * globals.css shows them for anyone without JS.
 */
export function useInView<T extends HTMLElement = HTMLDivElement>({
  threshold = 0.16,
  rootMargin = "0px 0px -8% 0px",
  once = true,
}: Options = {}) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const io = new IntersectionObserver(
      ([entry]) => {
        // Reveal when visible, or when the element is already above the viewport
        // (deep link, refresh with scroll restoration, an instant jump to bottom).
        if (entry.isIntersecting || entry.boundingClientRect.bottom <= 0) {
          setInView(true);
          if (once) io.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { threshold, rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold, rootMargin, once]);

  return { ref, inView };
}
