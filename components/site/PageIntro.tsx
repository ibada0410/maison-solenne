import { Headline } from "@/components/anim/Headline";
import { SectionMark } from "@/components/ui/SectionMark";
import styles from "./PageIntro.module.css";

type Props = {
  eyebrow: string;
  letter?: string;
  titleLines: string[];
  title: string;
  lead?: string;
  align?: "left" | "center";
};

/** The header every non-home page opens with: struck mark, display title, one line of lead. */
export function PageIntro({ eyebrow, letter, titleLines, title, lead, align = "left" }: Props) {
  return (
    <header className={`u-container u-page ${styles.intro}`} data-align={align}>
      <SectionMark label={eyebrow} letter={letter} />
      <Headline
        as="h1"
        className={styles.title}
        aria-label={title}
        lines={titleLines}
        baseDelay={0.05}
      />
      {lead ? <p className={styles.lead}>{lead}</p> : null}
    </header>
  );
}
