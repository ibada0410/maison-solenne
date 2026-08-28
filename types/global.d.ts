import type Lenis from "lenis";

declare global {
  interface Window {
    /** The live Lenis instance while smooth scroll is active; undefined under reduced motion. */
    __lenis?: Lenis;
  }
}

export {};
