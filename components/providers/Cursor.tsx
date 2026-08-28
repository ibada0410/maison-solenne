"use client";

import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { lerp } from "@/lib/utils";

/**
 * A single struck ring that trails the pointer. On elements marked
 * `data-cursor="drag"` (etc.) it widens and shows a one-word intent.
 * Fine-pointer devices only; stands down entirely under reduced motion.
 */
export function Cursor() {
  const reduced = usePrefersReducedMotion();
  const ringRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");
  const [active, setActive] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (reduced) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    document.documentElement.dataset.cursorMode = "custom";
    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const pos = { ...target };
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      setVisible(true);
      const hit = (e.target as Element | null)?.closest<HTMLElement>("[data-cursor]");
      if (hit) {
        setActive(true);
        setLabel(hit.dataset.cursor && hit.dataset.cursor !== "true" ? hit.dataset.cursor : "");
      } else {
        setActive(false);
        setLabel("");
      }
    };
    const onLeave = () => setVisible(false);

    const tick = () => {
      pos.x = lerp(pos.x, target.x, 0.18);
      pos.y = lerp(pos.y, target.y, 0.18);
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerout", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerout", onLeave);
      delete document.documentElement.dataset.cursorMode;
    };
  }, [reduced]);

  if (reduced) return null;

  return (
    <div
      ref={ringRef}
      aria-hidden
      data-active={active || undefined}
      data-has-label={label ? true : undefined}
      style={{ opacity: visible ? 1 : 0 }}
      className="cursor-ring"
    >
      <span className="cursor-ring__label">{label}</span>
    </div>
  );
}
