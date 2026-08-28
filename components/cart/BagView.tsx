"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart, cartCount, cartSubtotal } from "@/lib/cart";
import { formatPrice } from "@/lib/utils";
import { Artwork } from "@/components/media/Artwork";
import { SectionMark } from "@/components/ui/SectionMark";
import { ArrowLink } from "@/components/ui/ArrowLink";
import styles from "./BagView.module.css";

export function BagView() {
  const { lines, hydrated, setQty, remove } = useCart();
  const [notice, setNotice] = useState(false);
  const count = cartCount(lines);
  const subtotal = cartSubtotal(lines);

  if (hydrated && lines.length === 0) {
    return (
      <div className={styles.empty}>
        <SectionMark label="The bag" letter="B" />
        <p className={styles.emptyLine}>Nothing here yet.</p>
        <ArrowLink href="/jewelry">Look at the jewelry</ArrowLink>
      </div>
    );
  }

  return (
    <div className={styles.wrap}>
      <SectionMark label={`The bag${count ? ` — ${count}` : ""}`} letter="B" />
      <h1 className={styles.title}>Your pieces</h1>

      <div className={styles.layout}>
        <ul className={styles.lines}>
          {lines.map((l) => (
            <li key={l.slug + (l.size ?? "")} className={styles.line}>
              <Link href={`/products/${l.slug}`} className={styles.thumb}>
                <Artwork slot={l.image} sizes="140px" />
              </Link>
              <div className={styles.body}>
                <div className={styles.top}>
                  <Link href={`/products/${l.slug}`} className={styles.name}>
                    {l.name}
                  </Link>
                  <span>{formatPrice(l.price * l.qty)}</span>
                </div>
                <p className={styles.meta}>
                  {l.collection}
                  {l.size ? ` · ${l.size}` : ""}
                </p>
                <div className={styles.controls}>
                  <div className={styles.qty}>
                    <button type="button" onClick={() => setQty(l.slug, l.size, l.qty - 1)} aria-label={`Reduce ${l.name}`}>
                      –
                    </button>
                    <span>{l.qty}</span>
                    <button type="button" onClick={() => setQty(l.slug, l.size, l.qty + 1)} aria-label={`Add ${l.name}`}>
                      +
                    </button>
                  </div>
                  <button type="button" className={styles.remove} onClick={() => remove(l.slug, l.size)}>
                    Remove
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <aside className={styles.summary}>
          <div className={styles.sumRow}>
            <span>Subtotal</span>
            <span>{formatPrice(subtotal)}</span>
          </div>
          <p className={styles.sumNote}>Duties and insured shipping are settled at checkout.</p>
          <button type="button" className={styles.checkout} onClick={() => setNotice(true)} data-cursor>
            Proceed to concierge checkout
          </button>
          {notice && (
            <p className={styles.notice} aria-live="polite">
              Concierge checkout opens later this year. Your bag stays on this device — or write to{" "}
              <Link href="/account" className="u-underline">
                client services
              </Link>{" "}
              and we&rsquo;ll complete the order by hand.
            </p>
          )}
          <div className={styles.keepShopping}>
            <ArrowLink href="/jewelry">Keep looking</ArrowLink>
          </div>
        </aside>
      </div>
    </div>
  );
}
