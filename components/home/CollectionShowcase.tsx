"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Collection } from "@/content/types";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { Artwork } from "@/components/media/Artwork";
import { SectionMark } from "@/components/ui/SectionMark";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { ordinal } from "@/lib/utils";
import styles from "./CollectionShowcase.module.css";

export function CollectionShowcase({ collections }: { collections: Collection[] }) {
  const SHOW = collections.slice(0, 3); // Aurelia, Tessera, Nocturne
  const showCount = SHOW.length;
  const reduced = usePrefersReducedMotion();
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (reduced || !root.current || showCount === 0) return;
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: root.current,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          setActive(Math.min(showCount - 1, Math.floor(self.progress * showCount)));
        },
      });
    }, root);
    return () => ctx.revert();
  }, [reduced, showCount]);

  if (reduced) {
    return (
      <section className={styles.fallback} data-ground="ink" aria-label="Collections">
        <div className="u-container">
          <SectionMark label="Collections" letter="C" variant="dark" />
        </div>
        {SHOW.map((c) => (
          <article key={c.slug} className={styles.fallbackItem}>
            <div className={styles.fallbackMedia}>
              <Artwork slot={`showcase.frame.${c.order}`} tone="dark" sizes="100vw" />
            </div>
            <div className={`u-container ${styles.fallbackBody}`}>
              <h3 className={styles.name}>{c.name}</h3>
              <p className={styles.tagline}>{c.tagline}</p>
              <ArrowLink href={`/collections/${c.slug}`} tone="ivory">
                View collection
              </ArrowLink>
            </div>
          </article>
        ))}
      </section>
    );
  }

  return (
    <section
      ref={root}
      className={styles.showcase}
      style={{ height: `${SHOW.length * 100}svh` }}
      data-ground="ink"
      aria-label="Collections"
    >
      <div className={styles.sticky}>
        {SHOW.map((c, i) => (
          <div
            key={c.slug}
            className={styles.layer}
            data-on={i === active || undefined}
            aria-hidden={i !== active}
          >
            <Artwork slot={`showcase.frame.${c.order}`} tone="dark" sizes="100vw" priority={i === 0} />
          </div>
        ))}
        <div className={styles.scrim} aria-hidden />

        <div className={`u-container ${styles.text}`}>
          <SectionMark label="Collections" letter="C" variant="dark" />
          <div className={styles.rows}>
            {SHOW.map((c, i) => (
              <div key={c.slug} className={styles.row} data-on={i === active || undefined}>
                <span className={styles.index}>{ordinal(i + 1)}</span>
                <h3 className={styles.name}>{c.name}</h3>
                <p className={styles.tagline}>{c.tagline}</p>
              </div>
            ))}
          </div>
          <Link href={`/collections/${SHOW[active].slug}`} className={styles.cta} data-cursor="view">
            View {SHOW[active].name}
            <span className={styles.ctaRule} aria-hidden />
          </Link>
        </div>

        <div className={styles.progress} aria-hidden>
          {SHOW.map((c, i) => (
            <span key={c.slug} data-on={i <= active || undefined} />
          ))}
        </div>
      </div>
    </section>
  );
}
