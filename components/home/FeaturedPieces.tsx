import { getFeaturedProducts, getCollectionNames } from "@/lib/data";
import { formatPrice, ordinal } from "@/lib/utils";
import { Reveal } from "@/components/anim/Reveal";
import { Headline } from "@/components/anim/Headline";
import { Artwork } from "@/components/media/Artwork";
import { SectionMark } from "@/components/ui/SectionMark";
import { ArrowLink } from "@/components/ui/ArrowLink";
import styles from "./home.module.css";

export async function FeaturedPieces() {
  const [all, names] = await Promise.all([getFeaturedProducts(), getCollectionNames()]);
  const pieces = all.slice(0, 3);

  return (
    <section className={styles.section} data-ground="ivory" aria-labelledby="featured-h">
      <div className="u-container">
        <div className={styles.featIntro}>
          <Reveal>
            <SectionMark label="Featured pieces" letter="F" />
          </Reveal>
          <Headline
            as="h2"
            id="featured-h"
            aria-label="A closer look"
            className={styles.sigHead}
            lines={["A closer", "look"]}
          />
        </div>

        <div className={styles.featList}>
          {pieces.map((p, i) => (
            <Reveal key={p.slug}>
              <article className={styles.piece} data-side={i % 2 === 0 ? "left" : "right"}>
                <div className={styles.pieceMedia}>
                  <Artwork slot={p.images[0]} sizes="(max-width: 900px) 100vw, 55vw" />
                </div>
                <div className={styles.pieceBody}>
                  <span className={styles.pieceIndex}>{ordinal(i + 1)}</span>
                  <h3 className={styles.pieceName}>{p.name}</h3>
                  <p className={styles.pieceSpec}>
                    <span>{names[p.collection] ?? p.collection}</span>
                    <span>{p.metal}</span>
                    {p.stones !== "None" ? <span>{p.stones}</span> : null}
                    <span>{formatPrice(p.price)}</span>
                  </p>
                  <ArrowLink href={`/products/${p.slug}`}>Discover the piece</ArrowLink>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
