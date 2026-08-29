import "server-only";

import { cache } from "react";
import type { Collection } from "@/content/types";
import { seedCollections } from "./seed";
import { makeStore } from "./store";

const store = makeStore<Collection>({
  table: "collections",
  keyField: "slug",
  seed: seedCollections,
  sortOf: (c, i) => c.order ?? i,
});

export const getCollections = cache(async (): Promise<Collection[]> => store.readAll());

export async function getCollection(slug: string): Promise<Collection | undefined> {
  return (await getCollections()).find((c) => c.slug === slug);
}

export async function getCollectionName(slug: string): Promise<string> {
  return (await getCollections()).find((c) => c.slug === slug)?.name ?? slug;
}

/** Build a slug→name map once, for components that label many products. */
export async function getCollectionNames(): Promise<Record<string, string>> {
  const all = await getCollections();
  return Object.fromEntries(all.map((c) => [c.slug, c.name]));
}

export async function upsertCollection(collection: Collection, sort?: number): Promise<void> {
  return store.upsert(collection, sort ?? collection.order);
}

export async function deleteCollection(slug: string): Promise<void> {
  return store.remove(slug);
}

export async function reorderCollections(slugs: string[]): Promise<void> {
  return store.reorder(slugs);
}
