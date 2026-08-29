import Link from "next/link";
import type { Product } from "@/content/types";
import { formatPrice } from "@/lib/utils";
import { Artwork } from "@/components/media/Artwork";
import styles from "./ProductCard.module.css";

type Props = {
  product: Product;
  /** Display name of the product's collection (from the data layer). */
  collectionLabel: string;
  /** next/image sizes hint for the card's lead image. */
  sizes?: string;
  priority?: boolean;
};

/** The catalogue unit: lead image, a second image on hover, name, metal, price. */
export function ProductCard({
  product: p,
  collectionLabel,
  sizes = "(max-width: 700px) 50vw, 30vw",
  priority,
}: Props) {
  return (
    <Link href={`/products/${p.slug}`} className={styles.card} data-cursor="view">
      <div className={styles.media}>
        <span className={styles.mediaMain}>
          <Artwork slot={p.images[0]} sizes={sizes} priority={priority} />
        </span>
        {p.images[1] ? (
          <span className={styles.mediaAlt} aria-hidden>
            <Artwork slot={p.images[1]} sizes={sizes} />
          </span>
        ) : null}
      </div>
      <div className={styles.body}>
        <div className={styles.row}>
          <h3 className={styles.name}>{p.name}</h3>
          <span className={styles.price}>{formatPrice(p.price)}</span>
        </div>
        <p className={styles.meta}>
          {collectionLabel} · {p.metal}
        </p>
      </div>
    </Link>
  );
}
