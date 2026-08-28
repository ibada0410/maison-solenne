import { Reveal } from "@/components/anim/Reveal";
import { Headline } from "@/components/anim/Headline";
import { Artwork } from "@/components/media/Artwork";
import { SectionMark } from "@/components/ui/SectionMark";
import { ArrowLink } from "@/components/ui/ArrowLink";
import styles from "./home.module.css";

export function SignatureIntro() {
  return (
    <section className={styles.section} data-ground="ivory" aria-labelledby="signature-h">
      <div className={`u-container ${styles.grid}`}>
        <div className={styles.sigText}>
          <Reveal>
            <SectionMark label="The signature" letter="A" />
          </Reveal>
          <Headline
            as="h2"
            className={styles.sigHead}
            id="signature-h"
            aria-label="The Signature Collection"
            lines={["The Signature", "Collection"]}
          />
          <Reveal delay={0.1}>
            <p className={styles.sigLead}>Designed with intention. Made to be remembered.</p>
            <ArrowLink href="/collections/aurelia">Explore the collection</ArrowLink>
          </Reveal>
        </div>

        <Reveal className={styles.sigMedia}>
          <Artwork slot="signature.intro" sizes="(max-width: 900px) 100vw, 45vw" />
        </Reveal>
      </div>
    </section>
  );
}
