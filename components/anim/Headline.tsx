"use client";

import type { ElementType } from "react";
import { useInView } from "@/hooks/useInView";
import { cn } from "@/lib/utils";
import styles from "./Headline.module.css";

type HeadlineProps = {
  /** Each entry is one visual line; it rises from its own mask. */
  lines: (string | React.ReactNode)[];
  as?: ElementType;
  className?: string;
  id?: string;
  /** Accessible name when the visible lines don't read cleanly joined. */
  "aria-label"?: string;
  /** Start the stagger a little later (e.g. after a hero image reveal). */
  baseDelay?: number;
  once?: boolean;
};

/**
 * Display type that arrives line by line, each clipped to its own edge. Lines
 * are passed explicitly — no runtime text-splitting — so it renders identically
 * on the server and never reflows.
 */
export function Headline({
  lines,
  as,
  className,
  id,
  "aria-label": ariaLabel,
  baseDelay = 0,
  once = true,
}: HeadlineProps) {
  const Tag = (as ?? "h2") as ElementType;
  const { ref, inView } = useInView<HTMLElement>({ once, threshold: 0.3 });

  return (
    <Tag
      ref={ref}
      id={id}
      aria-label={ariaLabel}
      className={cn(styles.headline, className)}
      data-in={inView || undefined}
    >
      {lines.map((line, i) => (
        <span key={i} className={styles.mask} aria-hidden={ariaLabel ? true : undefined}>
          <span className={styles.line} style={{ transitionDelay: `${baseDelay + i * 0.08}s` }}>
            {line}
          </span>
        </span>
      ))}
    </Tag>
  );
}
