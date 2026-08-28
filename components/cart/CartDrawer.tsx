"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { useCart, cartCount, cartSubtotal } from "@/lib/cart";
import { DUR, EASE_LUX } from "@/lib/motion";
import { lockScroll, unlockScroll } from "@/lib/scroll-lock";
import { formatPrice } from "@/lib/utils";
import { Artwork } from "@/components/media/Artwork";
import { AssayMark } from "@/components/ui/AssayMark";
import styles from "./CartDrawer.module.css";

export function CartDrawer() {
  const { lines, isOpen, close, remove, setQty } = useCart();
  const [notice, setNotice] = useState(false);
  const count = cartCount(lines);
  const subtotal = cartSubtotal(lines);

  useEffect(() => {
    if (!isOpen) return;
    lockScroll();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => {
      unlockScroll();
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, close]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className={styles.backdrop}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: DUR.fast, ease: EASE_LUX }}
            onClick={close}
          />
          <motion.aside
            className={styles.drawer}
            role="dialog"
            aria-label="Shopping bag"
            aria-modal="true"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: DUR.base, ease: EASE_LUX }}
          >
            <header className={styles.head}>
              <span className="u-eyebrow">
                The bag {count > 0 ? `— ${count}` : ""}
              </span>
              <button type="button" onClick={close} className={styles.close} data-cursor>
                Close
              </button>
            </header>

            {lines.length === 0 ? (
              <div className={styles.empty}>
                <AssayMark size={20} />
                <p className="u-serif">Your bag is empty.</p>
                <Link href="/jewelry" className="u-underline" onClick={close}>
                  Look at the jewelry
                </Link>
              </div>
            ) : (
              <>
                <ul className={styles.lines}>
                  {lines.map((l) => (
                    <li key={l.slug + (l.size ?? "")} className={styles.line}>
                      <Link href={`/products/${l.slug}`} className={styles.thumb} onClick={close}>
                        <Artwork slot={l.image} sizes="120px" />
                      </Link>
                      <div className={styles.lineBody}>
                        <div className={styles.lineTop}>
                          <Link href={`/products/${l.slug}`} onClick={close} className={styles.lineName}>
                            {l.name}
                          </Link>
                          <span>{formatPrice(l.price * l.qty)}</span>
                        </div>
                        <p className={styles.lineMeta}>
                          {l.collection}
                          {l.size ? ` · Size ${l.size}` : ""}
                        </p>
                        <div className={styles.qtyRow}>
                          <div className={styles.qty}>
                            <button
                              type="button"
                              onClick={() => setQty(l.slug, l.size, l.qty - 1)}
                              aria-label={`Reduce quantity of ${l.name}`}
                            >
                              –
                            </button>
                            <span aria-live="polite">{l.qty}</span>
                            <button
                              type="button"
                              onClick={() => setQty(l.slug, l.size, l.qty + 1)}
                              aria-label={`Increase quantity of ${l.name}`}
                            >
                              +
                            </button>
                          </div>
                          <button
                            type="button"
                            className={styles.remove}
                            onClick={() => remove(l.slug, l.size)}
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>

                <footer className={styles.foot}>
                  <div className={styles.subtotal}>
                    <span>Subtotal</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  <p className={styles.tax}>Duties and shipping considered at checkout.</p>
                  <button
                    type="button"
                    className={styles.checkout}
                    onClick={() => setNotice(true)}
                    data-cursor
                  >
                    Proceed to concierge checkout
                  </button>
                  {notice && (
                    <p className={styles.notice} aria-live="polite">
                      Concierge checkout opens soon. Your bag is saved to this device — or
                      write to us and we will complete the order by hand.
                    </p>
                  )}
                </footer>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
