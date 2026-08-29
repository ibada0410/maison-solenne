import type { Metadata } from "next";
import { PageIntro } from "@/components/site/PageIntro";
import { Reveal } from "@/components/anim/Reveal";
import { SectionMark } from "@/components/ui/SectionMark";
import { Artwork } from "@/components/media/Artwork";
import { ArrowLink } from "@/components/ui/ArrowLink";
import styles from "@/components/about/about.module.css";

export const metadata: Metadata = {
  title: "The house",
  description:
    "Maison Solenne makes fine jewelry by hand in Lahore — objects of meaning, designed for the moments that become memories.",
};

const CRAFT = [
  { word: "Gold", slot: "craft.gold", note: "Poured, rolled and drawn down in the workshop." },
  { word: "Stone", slot: "craft.stone", note: "Chosen at the bench, one at a time, in north light." },
  { word: "Craft", slot: "craft.craft", note: "Filed, set and finished by a single pair of hands." },
  { word: "Time", slot: "craft.time", note: "Days of it, folded into something you can hold." },
];

export default function AboutPage() {
  return (
    <>
      <PageIntro
        eyebrow="The house"
        letter="H"
        title="More than jewelry"
        titleLines={["More than", "jewelry"]}
        lead="A small house. We make a few things a year, and we make them to be kept."
      />

      <section className={`u-container ${styles.philosophy}`}>
        <Reveal>
          <p className={styles.statement}>
            Objects of meaning, designed for the moments that become memories.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <div className={styles.columns}>
            <p>
              Solenne began with a plain idea: that a piece of jewelry should be able to carry the
              weight of the day you were given it, and every day after. That rules out anything
              hollow, anything rushed, anything designed to be replaced.
            </p>
            <p>
              So we work in solid gold and platinum, with natural stones, at a pace the material
              sets. The house does not chase seasons. A piece enters the collection when it is
              right, and it stays.
            </p>
          </div>
        </Reveal>
      </section>

      <section id="craft" className={styles.craft}>
        <div className="u-container">
          <Reveal>
            <SectionMark label="Crafted in light" letter="G" variant="dark" />
            <h2 className={styles.craftHead}>Crafted in light</h2>
            <p className={styles.craftLead}>
              Every Solenne piece passes across one north-facing bench. The light there does not
              move much, and it does not flatter — which is exactly what you want when you are
              setting a stone.
            </p>
          </Reveal>
          <div className={styles.craftGrid}>
            {CRAFT.map((c) => (
              <Reveal key={c.word}>
                <div>
                  <div className={styles.craftFrame}>
                    <Artwork slot={c.slot} tone="dark" sizes="(max-width: 820px) 100vw, 45vw" />
                  </div>
                  <div className={styles.craftItem}>
                    <p className={styles.craftWord}>{c.word}</p>
                    <p className={styles.craftNote}>{c.note}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className={`u-container ${styles.place}`}>
        <Reveal className={styles.placeMedia}>
          <Artwork slot="story.atelier" sizes="(max-width: 820px) 100vw, 45vw" />
        </Reveal>
        <Reveal>
          <div>
            <SectionMark label="Where we are" letter="L" />
            <h2 className={styles.placeHead}>Made in Lahore</h2>
            <p className={styles.placeCopy}>
              The studio is in Lahore, above a quiet street. You are welcome to visit — to see a
              piece in daylight, to talk through a commission, or simply to look. Appointments are
              unhurried and there is always tea.
            </p>
            <ArrowLink href="/account">Book an appointment</ArrowLink>
          </div>
        </Reveal>
      </section>
    </>
  );
}
