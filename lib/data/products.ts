import "server-only";

import { cache } from "react";
import type { Product } from "@/content/types";
import { seedProducts } from "./seed";
import { makeStore } from "./store";

const store = makeStore<Product>({
  table: "products",
  keyField: "slug",
  seed: seedProducts,
  sortOf: (_p, i) => i,
});

/** All pieces, in catalogue order. Cached per request. */
export const getProducts = cache(async (): Promise<Product[]> => store.readAll());

export async function getProduct(slug: string): Promise<Product | undefined> {
  return (await getProducts()).find((p) => p.slug === slug);
}

export async function getFeaturedProducts(): Promise<Product[]> {
  return (await getProducts()).filter((p) => p.featured);
}

export async function getProductsInCollection(collectionSlug: string): Promise<Product[]> {
  return (await getProducts()).filter((p) => p.collection === collectionSlug);
}

export async function upsertProduct(product: Product, sort?: number): Promise<void> {
  return store.upsert(product, sort);
}

export async function deleteProduct(slug: string): Promise<void> {
  return store.remove(slug);
}

export async function reorderProducts(slugs: string[]): Promise<void> {
  return store.reorder(slugs);
}
