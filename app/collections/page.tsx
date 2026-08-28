import type { Metadata } from "next";
import { collections } from "@/content/collections";
import { PageIntro } from "@/components/site/PageIntro";
import { CollectionRow } from "@/components/collections/CollectionRow";
import styles from "@/components/collections/collections.module.css";

export const metadata: Metadata = {
  title: "Collections",
  description:
    "Five lines from Maison Solenne — Aurelia, Tessera, Nocturne, Ligne and Solstice. Each with its own temperament.",
};

export default function CollectionsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Collections"
        letter="C"
        title="Five ways to think"
        titleLines={["Five ways", "to think"]}
        lead="Each line begins with a different question — about light, about weight, about the hours a piece is meant to be worn."
      />
      <div className={`u-container ${styles.list}`}>
        {collections.map((c, i) => (
          <CollectionRow key={c.slug} collection={c} index={i} />
        ))}
      </div>
    </>
  );
}
