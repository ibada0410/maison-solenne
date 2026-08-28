"use client";

import { motion } from "motion/react";
import { DUR, EASE_LUX } from "@/lib/motion";

/**
 * Runs on every navigation. A quiet cross-fade in — opacity only, so it never
 * creates a transform context that would break the fixed header or the pinned
 * scroll sections inside a page.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: DUR.base, ease: EASE_LUX }}
    >
      {children}
    </motion.div>
  );
}
