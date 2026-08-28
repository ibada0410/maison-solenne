import { AssayMark } from "./AssayMark";
import styles from "./SectionMark.module.css";

type Props = {
  label: string;
  letter?: string;
  variant?: "light" | "dark";
  className?: string;
};

/**
 * The struck label that opens most sections: the house hallmark, a hairline,
 * and an eyebrow. It stands in for the generic "01 / 02" section number — the
 * mark itself carries the house, the words say where you are.
 */
export function SectionMark({ label, letter = "S", variant = "light", className }: Props) {
  return (
    <div className={`${styles.mark} ${className ?? ""}`} data-variant={variant}>
      <AssayMark size={15} letter={letter} variant={variant} />
      <span className={styles.rule} aria-hidden />
      <span className={styles.label}>{label}</span>
    </div>
  );
}
