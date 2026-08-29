import type { Metadata } from "next";
import Link from "next/link";
import { getJournal } from "@/lib/data";
import { PageIntro } from "@/components/site/PageIntro";
import { Reveal } from "@/components/anim/Reveal";
import { Artwork } from "@/components/media/Artwork";
import { ArrowLink } from "@/components/ui/ArrowLink";
import styles from "@/components/journal/journal.module.css";

export const metadata: Metadata = {
  title: "Journal",
  description: "Notes from the bench — on craft, stones, and the house.",
};

const fmt = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

export default async function JournalPage() {
  const journal = await getJournal();
  return (
    <>
      <PageIntro
        eyebrow="Journal"
        letter="J"
        title="Notes from the bench"
        titleLines={["Notes from", "the bench"]}
        lead="Written rarely, and only when there is something worth saying."
      />
      <div className={`u-container ${styles.list}`}>
        {journal.map((e) => (
          <Reveal key={e.slug}>
            <article className={styles.entry}>
              <Link href={`/journal/${e.slug}`} className={styles.entryMedia} data-cursor="read">
                <Artwork slot={e.heroSlot} tone="dark" sizes="(max-width: 820px) 100vw, 50vw" />
              </Link>
              <div>
                <div className={styles.entryMeta}>
                  <span>{e.category}</span>
                  <span>{fmt(e.date)}</span>
                  <span>{e.readingMinutes} min</span>
                </div>
                <h2 className={styles.entryTitle}>
                  <Link href={`/journal/${e.slug}`}>{e.title}</Link>
                </h2>
                <p className={styles.entryDek}>{e.dek}</p>
                <ArrowLink href={`/journal/${e.slug}`} cursor="read">
                  Read
                </ArrowLink>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </>
  );
}
