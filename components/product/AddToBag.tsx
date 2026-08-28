"use client";

import { useState } from "react";
import type { Product } from "@/content/types";
import { collectionName } from "@/content/collections";
import { useCart } from "@/lib/cart";
import styles from "./pdp.module.css";

export function AddToBag({ product: p }: { product: Product }) {
  const add = useCart((s) => s.add);
  const [size, setSize] = useState<string | undefined>(undefined);
  const [touched, setTouched] = useState(false);
  const [added, setAdded] = useState(false);

  const needsSize = Boolean(p.sizes?.length);
  const ready = !needsSize || Boolean(size);

  const onAdd = () => {
    if (!ready) {
      setTouched(true);
      return;
    }
    add({
      slug: p.slug,
      name: p.name,
      collection: collectionName(p.collection),
      price: p.price,
      image: p.images[0],
      size,
    });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 4000);
  };

  return (
    <div className={styles.sizes}>
      {needsSize && (
        <>
          <div className={styles.sizeRow}>
            <span className="u-eyebrow">
              {p.category === "rings" ? "Select size" : p.category === "necklaces" ? "Select length" : "Select fit"}
            </span>
            <button type="button" className={styles.sizeGuide}>
              Size guide
            </button>
          </div>
          <div className={styles.sizeChips} role="group" aria-label="Size">
            {p.sizes!.map((s) => (
              <button
                key={s}
                type="button"
                className={styles.sizeChip}
                data-on={size === s || undefined}
                aria-pressed={size === s}
                onClick={() => {
                  setSize(s);
                  setTouched(false);
                }}
              >
                {s}
              </button>
            ))}
          </div>
        </>
      )}

      <button type="button" className={styles.add} onClick={onAdd} aria-disabled={!ready} data-cursor>
        {ready ? "Add to bag" : "Select a size"}
      </button>

      <p className={styles.added} aria-live="polite">
        {added
          ? `Added — ${p.name} is in your bag.`
          : touched && !ready
            ? "Choose a size to continue."
            : " "}
      </p>

      <p className={styles.assurance}>
        Complimentary insured shipping and gift packaging. Every piece is hallmarked and
        registered to you, and can be re-polished by the house for life.
      </p>
    </div>
  );
}
