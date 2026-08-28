import type { Collection } from "@/content/types";
import { Reveal } from "@/components/anim/Reveal";
import { Artwork } from "@/components/media/Artwork";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { ordinal } from "@/lib/utils";
import styles from "./collections.module.css";

export function CollectionRow({ collection: c, index }: { collection: Collection; index: number }) {
  return (
    <Reveal>
      <article className={styles.row} data-side={index % 2 === 0 ? "left" : "right"}>
        <div className={styles.rowMedia}>
          <Artwork slot={c.heroSlot} sizes="(max-width: 900px) 100vw, 55vw" />
        </div>
        <div className={styles.rowBody}>
          <span className={styles.rowIndex}>{ordinal(c.order)}</span>
          <span className="u-eyebrow">{c.eyebrow}</span>
          <h2 className={styles.rowName}>{c.name}</h2>
          <p className={styles.rowTagline}>{c.tagline}</p>
          <p className={styles.rowDesc}>{c.description}</p>
          <ArrowLink href={`/collections/${c.slug}`}>Enter {c.name}</ArrowLink>
        </div>
      </article>
    </Reveal>
  );
}
