"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { NavItem, SiteMeta } from "@/content/types";
import { useCart, cartCount } from "@/lib/cart";
import { DUR, EASE_LUX } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { Artwork } from "@/components/media/Artwork";
import { AssayMark } from "@/components/ui/AssayMark";
import { MobileMenu } from "./MobileMenu";
import styles from "./Header.module.css";

export function Header({ site, nav }: { site: SiteMeta; nav: NavItem[] }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openPanel, setOpenPanel] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimer = useRef<number | undefined>(undefined);

  const lines = useCart((s) => s.lines);
  const hydrated = useCart((s) => s.hydrated);
  const openBag = useCart((s) => s.open);
  const count = cartCount(lines);

  const overDark = pathname === "/" && !scrolled && !openPanel;
  const solid = !overDark;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenPanel(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const scheduleClose = useCallback(() => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpenPanel(null), 120);
  }, []);
  const cancelClose = useCallback(() => window.clearTimeout(closeTimer.current), []);

  const active = nav.find((n) => n.label === openPanel && n.panel);

  return (
    <>
      <header
        className={styles.header}
        data-solid={solid}
        data-over-dark={overDark}
        onMouseLeave={scheduleClose}
      >
        <div className={cn("u-container", styles.bar)}>
          <nav className={styles.navLeft} aria-label="Primary">
            {nav.map((item) => (
              <NavTrigger
                key={item.label}
                item={item}
                open={openPanel === item.label}
                onOpen={() => {
                  cancelClose();
                  setOpenPanel(item.panel ? item.label : null);
                }}
                onSelect={() => setOpenPanel(null)}
              />
            ))}
          </nav>

          <button
            type="button"
            className={styles.menuToggle}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen((v) => !v)}
          >
            <MenuGlyph open={mobileOpen} />
            {mobileOpen ? "Close" : "Menu"}
          </button>

          <Link href="/" className={styles.wordmark} aria-label={`${site.legalName} — home`}>
            {site.wordmark}
          </Link>

          <div className={styles.navRight}>
            <Link href="/search" className={cn(styles.iconbtn, styles.hideSm)} data-cursor>
              Search
            </Link>
            <Link href="/account" className={cn(styles.iconbtn, styles.hideSm)} data-cursor>
              Account
            </Link>
            <button type="button" className={styles.iconbtn} onClick={openBag} data-cursor="open">
              Bag{" "}
              <span className={styles.count}>({hydrated ? count : 0})</span>
            </button>
          </div>
        </div>

        <AnimatePresence>
          {active?.panel && (
            <motion.div
              key={active.label}
              className={styles.panelWrap}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: DUR.base, ease: EASE_LUX }}
              onMouseEnter={cancelClose}
              onMouseLeave={scheduleClose}
            >
              <div className={cn("u-container", styles.panel)}>
                <p className={styles.panelIntro}>{active.panel.intro}</p>
                {active.panel.columns.map((col) => (
                  <div key={col.heading} className={styles.panelCol}>
                    <span className={cn("u-eyebrow", styles.panelHeading)}>{col.heading}</span>
                    {col.links.map((l) => (
                      <Link
                        key={l.href + l.label}
                        href={l.href}
                        className={styles.panelLink}
                        onClick={() => setOpenPanel(null)}
                      >
                        {l.label}
                      </Link>
                    ))}
                  </div>
                ))}
                <Link
                  href={active.panel.featureHref}
                  className={styles.panelFeature}
                  data-cursor="view"
                  onClick={() => setOpenPanel(null)}
                >
                  <span className={styles.panelFeatureMedia}>
                    <Artwork slot={active.panel.featureSlot} sizes="40vw" />
                  </span>
                  <span className={styles.panelFeatureLabel}>
                    <span className="u-serif">{active.panel.featureLabel}</span>
                    <AssayMark size={13} letter="I" />
                  </span>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {active && <div className={styles.backdrop} onClick={() => setOpenPanel(null)} aria-hidden />}

      <MobileMenu nav={nav} open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}

function NavTrigger({
  item,
  open,
  onOpen,
  onSelect,
}: {
  item: NavItem;
  open: boolean;
  onOpen: () => void;
  onSelect: () => void;
}) {
  if (!item.panel) {
    return (
      <Link href={item.href} className={styles.navlink} onClick={onSelect}>
        {item.label}
      </Link>
    );
  }
  return (
    <Link
      href={item.href}
      className={styles.navlink}
      aria-expanded={open}
      onMouseEnter={onOpen}
      onFocus={onOpen}
      onClick={onSelect}
    >
      {item.label}
    </Link>
  );
}

function MenuGlyph({ open }: { open: boolean }) {
  return (
    <svg width="16" height="10" viewBox="0 0 16 10" aria-hidden fill="none" stroke="currentColor" strokeWidth="1">
      <line x1="0" y1="1" x2="16" y2="1" style={{ transformOrigin: "center", transform: open ? "rotate(45deg) translateY(3.5px)" : "none", transition: "transform .3s var(--ease-lux)" }} />
      <line x1="0" y1="9" x2="16" y2="9" style={{ transformOrigin: "center", transform: open ? "rotate(-45deg) translateY(-3.5px)" : "none", transition: "transform .3s var(--ease-lux)" }} />
    </svg>
  );
}
