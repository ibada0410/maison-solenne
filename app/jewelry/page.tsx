import type { Metadata } from "next";
import { Suspense } from "react";
import { products } from "@/content/products";
import { PageIntro } from "@/components/site/PageIntro";
import { Catalogue } from "@/components/product/Catalogue";

export const metadata: Metadata = {
  title: "Jewelry",
  description: "Every piece from Maison Solenne — rings, necklaces, earrings and bracelets in gold and platinum.",
};

export default function JewelryPage() {
  return (
    <>
      <PageIntro
        eyebrow="The catalogue"
        letter="J"
        title="All jewelry"
        titleLines={["All", "jewelry"]}
        lead="Fourteen pieces, five collections. Filter by what it is, or what it's made of."
      />
      <div className="u-container">
        <Suspense fallback={null}>
          <Catalogue products={products} />
        </Suspense>
      </div>
    </>
  );
}
