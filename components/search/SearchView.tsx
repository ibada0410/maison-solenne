"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import type { JournalEntry, Product } from "@/content/types";
import { ProductCard } from "@/components/product/ProductCard";
import { Reveal } from "@/components/anim/Reveal";
import styles from "./SearchView.module.css";

export function SearchView({
  products,
  journal,
  collectionNames,
}: {
  products: Product[];
  journal: JournalEntry[];
  collectionNames: Record<string, string>;
}) {
  const router = useRouter();
  const params = useSearchParams();
  const [q, setQ] = useState(params.get("q") ?? "");

  const term = q.trim().toLowerCase();

  const matchedProducts = useMemo(() => {
    if (!term) return [];
    return products.filter((p) =>
      [p.name, collectionNames[p.collection] ?? p.collection, p.metal, p.stones, p.category, p.line]
        .join(" ")
        .toLowerCase()
        .includes(term),
    );
  }, [term, products, collectionNames]);

  const matchedJournal = useMemo(() => {
    if (!term) return [];
    return journal.filter((e) =>
      [e.title, e.dek, e.category].join(" ").toLowerCase().includes(term),
    );
  }, [term, journal]);

  return (
    <div className={styles.wrap}>
      <form
        className={styles.field}
        onSubmit={(e) => {
          e.preventDefault();
          router.replace(term ? `/search?q=${encodeURIComponent(q.trim())}` : "/search", { scroll: false });
        }}
      >
        <label htmlFor="q" className="u-eyebrow">
          Search
        </label>
        <input
          id="q"
          type="search"
          autoFocus
          placeholder="A piece, a metal, a stone…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          className={styles.input}
        />
      </form>

      {!term ? (
        <p className={styles.hint}>Try “gold”, “Aurelia”, “diamond”, or “craft”.</p>
      ) : (
        <div className={styles.results}>
          <section aria-labelledby="r-pieces">
            <h2 id="r-pieces" className={styles.resultHead}>
              Pieces
              <span>{matchedProducts.length}</span>
            </h2>
            {matchedProducts.length > 0 ? (
              <div className={styles.grid}>
                {matchedProducts.map((p) => (
                  <Reveal key={p.slug}>
                    <ProductCard
                      product={p}
                      collectionLabel={collectionNames[p.collection] ?? p.collection}
                      sizes="(max-width: 700px) 100vw, 22vw"
                    />
                  </Reveal>
                ))}
              </div>
            ) : (
              <p className={styles.none}>No pieces match “{q.trim()}”.</p>
            )}
          </section>

          <section aria-labelledby="r-journal">
            <h2 id="r-journal" className={styles.resultHead}>
              Journal
              <span>{matchedJournal.length}</span>
            </h2>
            {matchedJournal.length > 0 ? (
              <ul className={styles.journalList}>
                {matchedJournal.map((e) => (
                  <li key={e.slug}>
                    <Link href={`/journal/${e.slug}`} className={styles.journalLink}>
                      <span>{e.title}</span>
                      <span className={styles.journalDek}>{e.dek}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className={styles.none}>No journal entries match “{q.trim()}”.</p>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
