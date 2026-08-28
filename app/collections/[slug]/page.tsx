import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { collections, collectionBySlug } from "@/content/collections";
import { productsInCollection } from "@/content/products";
import { Artwork } from "@/components/media/Artwork";
import { Reveal } from "@/components/anim/Reveal";
import { SectionMark } from "@/components/ui/SectionMark";
import { ProductCard } from "@/components/product/ProductCard";
import { ArrowLink } from "@/components/ui/ArrowLink";
import styles from "@/components/collections/collections.module.css";

type Params = { slug: string };

export function generateStaticParams() {
  return collections.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const c = collectionBySlug(slug);
  if (!c) return {};
  return { title: c.name, description: c.description };
}

export default async function CollectionPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const c = collectionBySlug(slug);
  if (!c) notFound();

  const items = productsInCollection(c.slug);

  return (
    <>
      <section className={styles.detailHero}>
        <Artwork slot={c.heroSlot} tone="dark" priority sizes="100vw" />
        <div className={styles.detailHeroScrim} aria-hidden />
        <div className={`u-container ${styles.detailHeroInner}`}>
          <SectionMark label={c.eyebrow} letter={c.name[0]} variant="dark" />
          <h1 className={styles.detailHeroName}>{c.name}</h1>
          <p className={styles.detailHeroTagline}>{c.tagline}</p>
        </div>
      </section>

      <div className={`u-container ${styles.detailBody}`}>
        <Reveal>
          <p className={styles.detailDesc}>{c.description}</p>
        </Reveal>

        {items.length > 0 ? (
          <div className={styles.grid}>
            {items.map((p, i) => (
              <Reveal key={p.slug}>
                <ProductCard product={p} priority={i < 2} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div>
            <p className="u-lead">
              Solstice pieces are one of one, and shown by appointment rather than listed.
            </p>
            <div style={{ marginTop: "1.5rem" }}>
              <ArrowLink href="/account">Request an appointment</ArrowLink>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
