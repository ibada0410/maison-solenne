"use client";

import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { gsap } from "@/lib/gsap";
import { Artwork } from "@/components/media/Artwork";
import { SectionMark } from "@/components/ui/SectionMark";
import styles from "./CraftFilm.module.css";

const PANELS = [
  { word: "Gold", slot: "craft.gold", note: "Poured, rolled, and drawn down by hand." },
  { word: "Stone", slot: "craft.stone", note: "Chosen at the bench, in north light, one at a time." },
  { word: "Craft", slot: "craft.craft", note: "A claw filed to the last tenth it can survive." },
  { word: "Time", slot: "craft.time", note: "Days of it, in a thing you can hold." },
];

export function CraftFilm() {
  const reduced = usePrefersReducedMotion();
  const root = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduced || !pin.current) return;
    const ctx = gsap.context(() => {
      const layers = gsap.utils.toArray<HTMLElement>(`.${styles.layer}`);
      const words = gsap.utils.toArray<HTMLElement>(`.${styles.word}`);
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pin.current,
          start: "top top",
          end: () => "+=" + window.innerHeight * PANELS.length,
          scrub: true,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
      for (let i = 1; i < layers.length; i++) {
        tl.to(layers[i], { autoAlpha: 1, duration: 1 }, i)
          .to(layers[i].querySelector(`.${styles.layerImg}`), { scale: 1, duration: 1 }, i)
          .to(words[i - 1], { autoAlpha: 0, yPercent: -30, duration: 0.5 }, i)
          .fromTo(words[i], { autoAlpha: 0, yPercent: 30 }, { autoAlpha: 1, yPercent: 0, duration: 0.5 }, i + 0.2);
      }
      gsap.fromTo(
        `.${styles.progressBar}`,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: pin.current,
            start: "top top",
            end: () => "+=" + window.innerHeight * PANELS.length,
            scrub: true,
          },
        },
      );
    }, root);
    return () => ctx.revert();
  }, [reduced]);

  if (reduced) {
    return (
      <section className={styles.fallback} aria-label="Craft">
        <div className="u-container">
          <SectionMark label="Crafted in light" letter="G" variant="dark" />
        </div>
        {PANELS.map((p) => (
          <article key={p.word} className={styles.fallbackItem}>
            <div className={styles.fallbackMedia}>
              <Artwork slot={p.slot} tone="dark" sizes="100vw" />
            </div>
            <div className={`u-container ${styles.fallbackBody}`}>
              <h3 className={styles.wordStatic}>{p.word}</h3>
              <p className={styles.note}>{p.note}</p>
            </div>
          </article>
        ))}
      </section>
    );
  }

  return (
    <section ref={root} className={styles.craft} aria-label="Crafted in light">
      <div ref={pin} className={styles.pin}>
        {PANELS.map((p, i) => (
          <div key={p.word} className={styles.layer} style={i === 0 ? { opacity: 1, visibility: "visible" } : undefined}>
            <span className={styles.layerImg}>
              <Artwork slot={p.slot} tone="dark" sizes="100vw" priority={i === 0} />
            </span>
          </div>
        ))}
        <div className={styles.scrim} aria-hidden />

        <div className={`u-container ${styles.overlay}`}>
          <SectionMark label="Crafted in light" letter="G" variant="dark" />
          <div className={styles.words}>
            {PANELS.map((p, i) => (
              <div key={p.word} className={styles.word} style={i === 0 ? { opacity: 1, visibility: "visible" } : undefined}>
                <h3>{p.word}</h3>
                <p className={styles.note}>{p.note}</p>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.progress} aria-hidden>
          <span className={styles.progressBar} />
        </div>
      </div>
    </section>
  );
}
