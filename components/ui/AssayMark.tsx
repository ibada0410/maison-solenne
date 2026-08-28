import { cn } from "@/lib/utils";
import styles from "./AssayMark.module.css";

type AssayMarkProps = {
  /** Fineness punch: 750 = 18k gold, 950 = platinum, 925 = silver. */
  fineness?: "750" | "950" | "925";
  /** Edition / date letter struck in the final punch. */
  letter?: string;
  variant?: "light" | "dark";
  className?: string;
  /** Rendered height in pixels. Width follows. */
  size?: number;
  title?: string;
};

/**
 * The house hallmark — four struck punches read left to right:
 *
 *   ◇ S      sponsor's mark, the Solenne monogram
 *   ⬡ 750    standard mark, metal fineness
 *   ○ ✳      assay mark, the Solenne light
 *   ▭ A      edition letter
 *
 * This is the site's structural signature. It labels sections, heads product
 * specifications, signs the footer — always struck, never coloured.
 */
export function AssayMark({
  fineness = "750",
  letter = "S",
  variant = "light",
  className,
  size = 16,
  title,
}: AssayMarkProps) {
  return (
    <svg
      className={cn(styles.mark, variant === "dark" && styles.dark, className)}
      viewBox="0 0 150 24"
      height={size}
      width={size * (150 / 24)}
      role={title ? "img" : "presentation"}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      {title ? <title>{title}</title> : null}
      <g fill="none" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke">
        {/* sponsor — lozenge */}
        <path d="M12 2 22 12 12 22 2 12Z" />
        <text x="12" y="12" className={styles.glyph} fontSize="9">
          S
        </text>

        {/* standard — octagon shield */}
        <path d="M45 3h11l7 7v4l-7 7H45l-7-7v-4Z" transform="translate(-8 0)" />
        <text x="43.5" y="12" className={styles.glyph} fontSize="7.5" letterSpacing="-0.5">
          {fineness}
        </text>

        {/* assay — the Solenne light, in a circle */}
        <circle cx="87" cy="12" r="10" />
        <g stroke="currentColor" strokeWidth="1">
          <line x1="87" y1="5" x2="87" y2="9" />
          <line x1="87" y1="15" x2="87" y2="19" />
          <line x1="80" y1="12" x2="84" y2="12" />
          <line x1="90" y1="12" x2="94" y2="12" />
          <line x1="82" y1="7" x2="84.5" y2="9.5" />
          <line x1="89.5" y1="14.5" x2="92" y2="17" />
          <line x1="92" y1="7" x2="89.5" y2="9.5" />
          <line x1="84.5" y1="14.5" x2="82" y2="17" />
        </g>

        {/* edition — clipped rectangle */}
        <path d="M116 3h20l4 4v10l-4 4h-20l-4-4V7Z" />
        <text x="126" y="12" className={styles.glyph} fontSize="9">
          {letter}
        </text>
      </g>
    </svg>
  );
}
