import type { Metadata } from "next";
import { Suspense } from "react";
import { getProducts, getCollectionNames } from "@/lib/data";
import { PageIntro } from "@/components/site/PageIntro";
import { Catalogue } from "@/components/product/Catalogue";

export const metadata: Metadata = {
  title: "Jewelry",
  description:
    "Every piece from Maison Solenne — rings, necklaces, earrings and bracelets in gold and platinum.",
};

export default async function JewelryPage() {
  const [products, collectionNames] = await Promise.all([getProducts(), getCollectionNames()]);
  return (
    <>
      <PageIntro
        eyebrow="The catalogue"
        letter="J"
        title="All jewelry"
        titleLines={["All", "jewelry"]}
        lead={`${products.length} pieces, ${Object.keys(collectionNames).length} collections. Filter by what it is, or what it's made of.`}
      />
      <div className="u-container">
        <Suspense fallback={null}>
          <Catalogue products={products} collectionNames={collectionNames} />
        </Suspense>
      </div>
    </>
  );
}
