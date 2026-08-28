"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { gsap } from "@/lib/gsap";
import { lerp } from "@/lib/utils";
import { Artwork } from "@/components/media/Artwork";
import { Magnetic } from "@/components/ui/Magnetic";
import { AssayMark } from "@/components/ui/AssayMark";
import styles from "./Hero.module.css";

export function Hero() {
  const reduced = usePrefersReducedMotion();
  const root = useRef<HTMLElement>(null);
  const media = useRef<HTMLDivElement>(null);
  const spec = useRef<HTMLDivElement>(null);

  // Orchestrated load: ground → mark → image → headline → supporting → cue.
  useEffect(() => {
    // reveal the composed content once we're driving it (attribute, not state,
    // so there's no extra render)
    root.current?.setAttribute("data-ready", "true");
    if (reduced || !root.current) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(`.${styles.mark}`, { autoAlpha: 0, y: 8, duration: 1 }, 0.15)
        .from(media.current, { autoAlpha: 0, scale: 1.08, duration: 1.8 }, 0.1)
        .from(`.${styles.line} span`, { yPercent: 115, duration: 1, stagger: 0.12 }, 0.7)
        .from(`.${styles.support}`, { autoAlpha: 0, y: 16, duration: 1 }, 1.2)
        .from(`.${styles.cta}`, { autoAlpha: 0, y: 12, duration: 0.9 }, 1.5)
        .from(`.${styles.cue}`, { autoAlpha: 0, duration: 0.9 }, 1.8);
    }, root);
    return () => ctx.revert();
  }, [reduced]);

  // Drift the image a little as the hero leaves — depth, not spectacle.
  useEffect(() => {
    if (reduced || !media.current) return;
    const ctx = gsap.context(() => {
      gsap.to(media.current, {
        yPercent: 12,
        scale: 1.12,
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, root);
    return () => ctx.revert();
  }, [reduced]);

  // Cursor-driven specular light across the jewelry.
  useEffect(() => {
    if (reduced || !root.current || !spec.current) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const el = root.current;
    const layer = spec.current;
    const target = { x: 50, y: 40 };
    const pos = { ...target };
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      target.x = ((e.clientX - r.left) / r.width) * 100;
      target.y = ((e.clientY - r.top) / r.height) * 100;
    };
    const tick = () => {
      pos.x = lerp(pos.x, target.x, 0.08);
      pos.y = lerp(pos.y, target.y, 0.08);
      layer.style.setProperty("--mx", `${pos.x}%`);
      layer.style.setProperty("--my", `${pos.y}%`);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    el.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", onMove);
    };
  }, [reduced]);

  return (
    <section ref={root} className={styles.hero} data-ready="false" aria-label="Maison Solenne">
      <div ref={media} className={styles.media}>
        <Artwork slot="hero.primary" priority sizes="100vw" />
      </div>
      <div ref={spec} className={styles.spec} aria-hidden />
      <div className={styles.scrim} aria-hidden />

      <div className={`u-container ${styles.inner}`}>
        <span className={styles.mark}>
          <AssayMark variant="dark" size={17} letter="I" title="Maison Solenne, first edition" />
        </span>

        <h1 className={styles.headline} aria-label="The art of becoming">
          <span className={styles.line} aria-hidden>
            <span>The art</span>
          </span>
          <span className={styles.line} aria-hidden>
            <span>of becoming</span>
          </span>
        </h1>

        <p className={styles.support}>Made to become part of your story.</p>

        <div className={styles.cta}>
          <Magnetic>
            <Link href="/collections" className={styles.ctaLink} data-cursor="view">
              Discover the collection
              <span className={styles.ctaRule} aria-hidden />
            </Link>
          </Magnetic>
        </div>
      </div>

      <div className={styles.cue} aria-hidden>
        <span>Scroll</span>
        <span className={styles.cueLine} />
      </div>
    </section>
  );
}
