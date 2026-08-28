"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { productBySlug } from "@/content/products";
import { collectionName } from "@/content/collections";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { gsap } from "@/lib/gsap";
import { formatPrice } from "@/lib/utils";
import { Artwork } from "@/components/media/Artwork";
import { SectionMark } from "@/components/ui/SectionMark";
import { Reveal } from "@/components/anim/Reveal";
import styles from "./ProductRail.module.css";

const RAIL = [
  "aurelia-solitaire",
  "tessera-cuff",
  "nocturne-drop-earrings",
  "ligne-fine-chain",
  "aurelia-pendant",
  "tessera-collar",
]
  .map(productBySlug)
  .filter((p): p is NonNullable<typeof p> => Boolean(p));

export function ProductRail() {
  const reduced = usePrefersReducedMotion();
  const finePointer = useMediaQuery("(pointer: fine)");
  const root = useRef<HTMLElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  // Pinned horizontal scroll only where a mouse can drive it and motion is welcome.
  const native = reduced || !finePointer;

  useEffect(() => {
    if (native || !track.current || !viewport.current) return;
    const ctx = gsap.context(() => {
      const getDistance = () =>
        Math.max(0, track.current!.scrollWidth - viewport.current!.clientWidth);
      gsap.to(track.current, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: viewport.current,
          start: "top top",
          end: () => "+=" + getDistance(),
          scrub: 0.6,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
    }, root);
    return () => ctx.revert();
  }, [native]);

  return (
    <section ref={root} className={styles.rail} data-ground="ivory" aria-labelledby="rail-h">
      <div className="u-container">
        <Reveal>
          <SectionMark label="The pieces" letter="P" />
          <h2 id="rail-h" className={styles.heading}>
            Held in the hand
          </h2>
        </Reveal>
      </div>

      <div ref={viewport} className={styles.viewport} data-native={native || undefined}>
        <div ref={track} className={styles.track}>
          {RAIL.map((p) => (
            <Link
              key={p.slug}
              href={`/products/${p.slug}`}
              className={styles.card}
              data-cursor="view"
            >
              <div className={styles.cardMedia}>
                <span className={styles.cardMediaInner}>
                  <Artwork slot={p.images[0]} sizes="(max-width: 900px) 78vw, 34vw" />
                </span>
                {p.images[1] ? (
                  <span className={styles.cardMediaAlt} aria-hidden>
                    <Artwork slot={p.images[1]} sizes="(max-width: 900px) 78vw, 34vw" />
                  </span>
                ) : null}
              </div>
              <div className={styles.cardBody}>
                <div className={styles.cardTop}>
                  <h3 className={styles.cardName}>{p.name}</h3>
                  <span className={styles.cardPrice}>{formatPrice(p.price)}</span>
                </div>
                <p className={styles.cardMeta}>
                  {collectionName(p.collection)} · {p.metal}
                </p>
                <span className={styles.cardCue} aria-hidden>
                  View piece
                  <span className={styles.cardCueRule} />
                </span>
              </div>
            </Link>
          ))}
          <Link href="/jewelry" className={styles.railEnd} data-cursor="view">
            <span>All jewelry</span>
            <span className={styles.railEndRule} aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
