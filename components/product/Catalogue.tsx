"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useMemo } from "react";
import type { Product } from "@/content/types";
import { Reveal } from "@/components/anim/Reveal";
import { ProductCard } from "./ProductCard";
import styles from "./Catalogue.module.css";

const CATEGORIES = [
  { key: "rings", label: "Rings" },
  { key: "necklaces", label: "Necklaces" },
  { key: "earrings", label: "Earrings" },
  { key: "bracelets", label: "Bracelets" },
] as const;

const METALS = [
  { key: "gold", label: "18k gold" },
  { key: "platinum", label: "Platinum" },
  { key: "black-rhodium", label: "Black rhodium" },
] as const;

const SORTS = [
  { key: "featured", label: "Featured" },
  { key: "price-asc", label: "Price, low to high" },
  { key: "price-desc", label: "Price, high to low" },
] as const;

function metalKey(metal: string): string {
  const m = metal.toLowerCase();
  if (m.includes("rhodium")) return "black-rhodium";
  if (m.includes("platinum")) return "platinum";
  return "gold";
}

export function Catalogue({
  products,
  collectionNames,
}: {
  products: Product[];
  collectionNames: Record<string, string>;
}) {
  const router = useRouter();
  const params = useSearchParams();

  const category = params.get("category") ?? "";
  const metal = params.get("metal") ?? "";
  const collection = params.get("collection") ?? "";
  const sort = params.get("sort") ?? "featured";

  const setParam = (key: string, value: string) => {
    const next = new URLSearchParams(params.toString());
    if (value && next.get(key) !== value) next.set(key, value);
    else next.delete(key);
    router.replace(next.toString() ? `/jewelry?${next}` : "/jewelry", { scroll: false });
  };

  const results = useMemo(() => {
    let list = products.slice();
    if (category) list = list.filter((p) => p.category === category);
    if (metal) list = list.filter((p) => metalKey(p.metal) === metal);
    if (collection) list = list.filter((p) => p.collection === collection);
    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    else if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    else list.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
    return list;
  }, [products, category, metal, collection, sort]);

  const hasFilters = Boolean(category || metal || collection);

  return (
    <>
      <div className={styles.bar}>
        <div className={styles.groups}>
          <FilterGroup
            label="Form"
            options={CATEGORIES}
            value={category}
            onChange={(v) => setParam("category", v)}
          />
          <FilterGroup
            label="Metal"
            options={METALS}
            value={metal}
            onChange={(v) => setParam("metal", v)}
          />
          <FilterGroup
            label="Collection"
            options={Object.entries(collectionNames).map(([key, label]) => ({ key, label }))}
            value={collection}
            onChange={(v) => setParam("collection", v)}
          />
        </div>

        <div className={styles.right}>
          <label className={styles.sort}>
            <span className="u-eyebrow">Sort</span>
            <select
              value={sort}
              onChange={(e) => setParam("sort", e.target.value === "featured" ? "" : e.target.value)}
            >
              {SORTS.map((s) => (
                <option key={s.key} value={s.key}>
                  {s.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <p className={styles.count} aria-live="polite">
        {results.length} {results.length === 1 ? "piece" : "pieces"}
        {hasFilters ? (
          <button type="button" className={styles.clear} onClick={() => router.replace("/jewelry", { scroll: false })}>
            Clear
          </button>
        ) : null}
      </p>

      {results.length > 0 ? (
        <div className={styles.grid}>
          {results.map((p, i) => (
            <Reveal key={p.slug}>
              <ProductCard
                product={p}
                collectionLabel={collectionNames[p.collection] ?? p.collection}
                priority={i < 3}
              />
            </Reveal>
          ))}
        </div>
      ) : (
        <p className="u-lead">Nothing matches that combination. Try widening it.</p>
      )}
    </>
  );
}

function FilterGroup<T extends { key: string; label: string }>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: readonly T[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className={styles.group} role="group" aria-label={label}>
      <span className="u-eyebrow">{label}</span>
      <div className={styles.chips}>
        {options.map((o) => (
          <button
            key={o.key}
            type="button"
            className={styles.chip}
            data-on={value === o.key || undefined}
            aria-pressed={value === o.key}
            onClick={() => onChange(o.key)}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}
