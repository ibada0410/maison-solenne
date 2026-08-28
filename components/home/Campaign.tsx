"use client";

import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { gsap } from "@/lib/gsap";
import { Artwork } from "@/components/media/Artwork";
import { AssayMark } from "@/components/ui/AssayMark";
import styles from "./home.module.css";

export function Campaign() {
  const reduced = usePrefersReducedMotion();
  const root = useRef<HTMLElement>(null);
  const media = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduced || !media.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        media.current,
        { yPercent: -6 },
        {
          yPercent: 6,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    }, root);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section ref={root} className={styles.campaign} aria-label="The 2026 campaign">
      <div ref={media} className={styles.campaignMedia}>
        <Artwork slot="campaign.spread" tone="dark" sizes="100vw" />
      </div>
      <p className={styles.campaignCaption}>
        <AssayMark size={13} variant="dark" letter="C" />
        Campaign — Spring 2026
      </p>
      <p className={styles.campaignTitle}>Worn into meaning</p>
    </section>
  );
}
