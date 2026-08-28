"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Single registration point for GSAP. Import { gsap, ScrollTrigger } from here,
 * never from "gsap" directly. registerPlugin is idempotent, so calling it on
 * every module load is harmless.
 */
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export { gsap, ScrollTrigger };
