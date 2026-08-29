import type { Metadata } from "next";
import { Suspense } from "react";
import { getProducts, getJournal, getCollectionNames } from "@/lib/data";
import { SearchView } from "@/components/search/SearchView";

export const metadata: Metadata = {
  title: "Search",
  description: "Search the collections and the journal.",
};

export default async function SearchPage() {
  const [products, journal, collectionNames] = await Promise.all([
    getProducts(),
    getJournal(),
    getCollectionNames(),
  ]);
  return (
    <div className="u-container u-page">
      <Suspense fallback={null}>
        <SearchView products={products} journal={journal} collectionNames={collectionNames} />
      </Suspense>
    </div>
  );
}
