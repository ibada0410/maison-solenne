import { Reveal } from "@/components/anim/Reveal";
import { Headline } from "@/components/anim/Headline";
import { Artwork } from "@/components/media/Artwork";
import { SectionMark } from "@/components/ui/SectionMark";
import { ArrowLink } from "@/components/ui/ArrowLink";
import styles from "./home.module.css";

export function BrandStory() {
  return (
    <section className={styles.section} data-ground="ink" aria-labelledby="story-h">
      <div className={`u-container ${styles.storyGrid}`}>
        <Reveal className={styles.storyMedia}>
          <Artwork slot="story.portrait" tone="dark" sizes="(max-width: 900px) 100vw, 50vw" />
        </Reveal>

        <div className={styles.storyBody}>
          <Reveal>
            <SectionMark label="The house" letter="H" variant="dark" />
          </Reveal>
          <Headline
            as="h2"
            id="story-h"
            aria-label="More than jewelry"
            className={styles.storyHead}
            lines={["More than", "jewelry"]}
          />
          <Reveal delay={0.1}>
            <p className={styles.storyCopy}>
              Objects of meaning, designed for the moments that become memories.
            </p>
            <ArrowLink href="/about" tone="ivory">
              Discover our story
            </ArrowLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
