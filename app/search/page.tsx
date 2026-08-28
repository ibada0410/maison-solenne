import type { Metadata } from "next";
import { Suspense } from "react";
import { products } from "@/content/products";
import { journal } from "@/content/journal";
import { SearchView } from "@/components/search/SearchView";

export const metadata: Metadata = {
  title: "Search",
  description: "Search the collections and the journal.",
};

export default function SearchPage() {
  return (
    <div className="u-container u-page">
      <Suspense fallback={null}>
        <SearchView products={products} journal={journal} />
      </Suspense>
    </div>
  );
}
