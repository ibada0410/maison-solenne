import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProduct, getProductsInCollection, getCollectionName } from "@/lib/data";
import { formatPrice } from "@/lib/utils";
import { Artwork } from "@/components/media/Artwork";
import { Reveal } from "@/components/anim/Reveal";
import { SectionMark } from "@/components/ui/SectionMark";
import { ProductCard } from "@/components/product/ProductCard";
import { AddToBag } from "@/components/product/AddToBag";
import styles from "@/components/product/pdp.module.css";

type Params = { slug: string };

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const p = await getProduct(slug);
  if (!p) return {};
  return {
    title: p.name,
    description: `${p.name} — ${p.metal}${p.stones !== "None" ? `, ${p.stones}` : ""}. ${p.line}`,
  };
}

export default async function ProductPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const p = await getProduct(slug);
  if (!p) notFound();

  const collectionLabel = await getCollectionName(p.collection);
  const related = (await getProductsInCollection(p.collection))
    .filter((x) => x.slug !== p.slug)
    .slice(0, 3);

  return (
    <div className="u-container u-page">
      <div className={styles.layout}>
        <div className={styles.gallery}>
          {p.images.map((slot, i) => (
            <figure key={slot} className={styles.frame}>
              <Artwork slot={slot} priority={i === 0} sizes="(max-width: 900px) 100vw, 60vw" />
            </figure>
          ))}
        </div>

        <div className={styles.panel}>
          <div className={styles.eyebrowRow}>
            <SectionMark label={collectionLabel} letter={p.name[0]} />
          </div>
          <h1 className={styles.name}>{p.name}</h1>
          <p className={styles.line}>{p.line}</p>
          <p className={styles.price}>{formatPrice(p.price)}</p>
          <p className={styles.desc}>{p.description}</p>

          <dl className={styles.spec}>
            <dt>Details</dt>
            <dd>
              <ul>
                {p.details.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </dd>
          </dl>

          <AddToBag product={p} collectionLabel={collectionLabel} />
        </div>
      </div>

      {related.length > 0 && (
        <section className={styles.related} aria-labelledby="related-h">
          <SectionMark label={`More from ${collectionLabel}`} letter={p.name[0]} />
          <h2 id="related-h" className="u-visually-hidden">
            More from {collectionLabel}
          </h2>
          <div className={styles.relatedGrid}>
            {related.map((r) => (
              <Reveal key={r.slug}>
                <ProductCard
                  product={r}
                  collectionLabel={collectionLabel}
                  sizes="(max-width: 700px) 100vw, 22vw"
                />
              </Reveal>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
