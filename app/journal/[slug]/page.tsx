import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { journal, journalBySlug } from "@/content/journal";
import { Artwork } from "@/components/media/Artwork";
import { SectionMark } from "@/components/ui/SectionMark";
import { ArrowLink } from "@/components/ui/ArrowLink";
import styles from "@/components/journal/journal.module.css";

type Params = { slug: string };

export function generateStaticParams() {
  return journal.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const e = journalBySlug(slug);
  if (!e) return {};
  return { title: e.title, description: e.dek };
}

const fmt = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

export default async function JournalArticle({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const e = journalBySlug(slug);
  if (!e) notFound();

  return (
    <article>
      <div className={styles.articleHero}>
        <Artwork slot={e.heroSlot} tone="dark" priority sizes="100vw" />
      </div>

      <div className="u-container">
        <div className={styles.article}>
          <div className={styles.articleMeta}>
            <span>{e.category}</span>
            <span>{fmt(e.date)}</span>
            <span>{e.readingMinutes} min</span>
          </div>
          <h1 className={styles.articleTitle}>{e.title}</h1>

          {e.body.map((block, i) => {
            if (block.type === "p") return <p key={i}>{block.text}</p>;
            if (block.type === "h") return <h2 key={i}>{block.text}</h2>;
            return (
              <blockquote key={i} className={styles.quote}>
                <p>{block.text}</p>
                {block.who ? <span className={styles.quoteWho}>{block.who}</span> : null}
              </blockquote>
            );
          })}

          <div className={styles.articleFoot}>
            <SectionMark label="Maison Solenne" letter="M" />
            <div style={{ marginTop: "1.25rem" }}>
              <ArrowLink href="/journal">Back to the journal</ArrowLink>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
