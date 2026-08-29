"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useEffect } from "react";
import type { NavItem } from "@/content/types";
import { DUR, EASE_LUX, STAGGER } from "@/lib/motion";
import { lockScroll, unlockScroll } from "@/lib/scroll-lock";
import { AssayMark } from "@/components/ui/AssayMark";
import styles from "./MobileMenu.module.css";

export function MobileMenu({
  nav,
  open,
  onClose,
}: {
  nav: NavItem[];
  open: boolean;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!open) return;
    lockScroll();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      unlockScroll();
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          className={styles.sheet}
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: DUR.base, ease: EASE_LUX }}
        >
          <nav className={styles.inner} aria-label="Primary">
            <button type="button" className={styles.close} onClick={onClose} aria-label="Close menu">
              Close
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden fill="none" stroke="currentColor" strokeWidth="1">
                <line x1="1" y1="1" x2="13" y2="13" />
                <line x1="13" y1="1" x2="1" y2="13" />
              </svg>
            </button>

            <ul className={styles.list}>
              {nav.map((item, i) => (
                <motion.li
                  key={item.label}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: DUR.base, ease: EASE_LUX, delay: 0.1 + i * STAGGER.base }}
                >
                  <Link href={item.href} className={styles.primary} onClick={onClose}>
                    {item.label}
                  </Link>
                  {item.panel && (
                    <div className={styles.sub}>
                      {item.panel.columns.flatMap((c) => c.links).map((l) => (
                        <Link key={l.href + l.label} href={l.href} className={styles.subLink} onClick={onClose}>
                          {l.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </motion.li>
              ))}
            </ul>

            <div className={styles.foot}>
              <Link href="/search" onClick={onClose} className={styles.footLink}>
                Search
              </Link>
              <Link href="/account" onClick={onClose} className={styles.footLink}>
                Account
              </Link>
              <AssayMark size={15} letter="M" title="Maison Solenne" />
            </div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
