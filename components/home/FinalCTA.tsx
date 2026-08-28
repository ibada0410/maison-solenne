import { Reveal } from "@/components/anim/Reveal";
import { SectionMark } from "@/components/ui/SectionMark";
import { ArrowLink } from "@/components/ui/ArrowLink";
import styles from "./home.module.css";

export function FinalCTA() {
  return (
    <section className={`${styles.section} ${styles.final}`} data-ground="ivory" aria-labelledby="final-h">
      <div className="u-container">
        <Reveal>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <SectionMark label="An invitation" letter="S" />
          </div>
          <p id="final-h" className={styles.finalLine}>
            Every piece begins with a conversation.
          </p>
          <div className={styles.finalCta}>
            <ArrowLink href="/account">Book an appointment</ArrowLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
