"use client";

import { useInView } from "@/hooks/useInView";
import { cn } from "@/lib/utils";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  /** Seconds of delay before this element settles in. */
  delay?: number;
  once?: boolean;
};

/**
 * The one reveal used everywhere: a slow rise and fade as the element enters.
 * Styling lives in `.u-reveal` / `.is-in` so it's a single tunable in CSS and
 * disappears cleanly under reduced motion.
 */
export function Reveal({ children, className, delay = 0, once = true }: RevealProps) {
  const { ref, inView } = useInView<HTMLDivElement>({ once });
  return (
    <div
      ref={ref}
      className={cn("u-reveal", inView && "is-in", className)}
      style={delay ? { transitionDelay: `${delay}s` } : undefined}
    >
      {children}
    </div>
  );
}
