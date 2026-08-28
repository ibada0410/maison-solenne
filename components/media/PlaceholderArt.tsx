import styles from "./PlaceholderArt.module.css";

/** Deterministic hash → seeded PRNG so each slot draws the same frame every build. */
function seeded(str: string) {
  let h = 1779033703 ^ str.length;
  for (let i = 0; i < str.length; i++) {
    h = Math.imul(h ^ str.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  return () => {
    h = Math.imul(h ^ (h >>> 16), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    h ^= h >>> 16;
    return (h >>> 0) / 4294967296;
  };
}

/** Two decimals — stable across JS engines, so server and client strings match. */
const q = (n: number) => n.toFixed(2);

type Props = { slot: string; tone: "dark" | "light" };

/**
 * The stand-in shown wherever a photograph hasn't been placed yet. Deliberately
 * quiet: a raked tonal ground, one soft bloom of light where the piece would
 * catch it, a faint arc, and film grain — an "image pending" frame that reads as
 * art-directed, not as a diagram.
 */
export function PlaceholderArt({ slot, tone }: Props) {
  const rand = seeded(slot);
  const angle = q(rand() * 360);
  const bx = q(24 + rand() * 52);
  const by = q(20 + rand() * 50);
  const bloom = q(30 + rand() * 22);
  const arcR = q(38 + rand() * 34);
  const arcX = q(30 + rand() * 40);
  const arcY = q(38 + rand() * 40);
  const noiseSeed = Math.floor(rand() * 97);
  const id = slot.replace(/[^a-z0-9]/gi, "");
  const ink = tone === "dark";

  const g0 = ink ? "#24211b" : "#f6f2e9";
  const g1 = ink ? "#161510" : "#ece6d9";
  const g2 = ink ? "#0d0c0a" : "#ddd6c7";

  return (
    <svg
      className={styles.art}
      data-tone={tone}
      viewBox="0 0 100 100"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
      suppressHydrationWarning
    >
      <defs>
        <linearGradient id={`lg-${id}`} gradientTransform={`rotate(${angle} 0.5 0.5)`}>
          <stop offset="0%" stopColor={g0} />
          <stop offset="58%" stopColor={g1} />
          <stop offset="100%" stopColor={g2} />
        </linearGradient>
        <radialGradient id={`bl-${id}`} cx={`${bx}%`} cy={`${by}%`} r={`${bloom}%`}>
          <stop offset="0%" stopColor={ink ? "#fff3dd" : "#ffffff"} stopOpacity={ink ? "0.14" : "0.85"} />
          <stop offset="100%" stopColor={ink ? "#fff3dd" : "#ffffff"} stopOpacity="0" />
        </radialGradient>
        <filter id={`n-${id}`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={noiseSeed} result="n" />
          <feColorMatrix in="n" type="saturate" values="0" />
          <feComponentTransfer>
            <feFuncA type="linear" slope={ink ? "0.055" : "0.045"} intercept="0" />
          </feComponentTransfer>
          <feComposite operator="over" in2="SourceGraphic" />
        </filter>
      </defs>

      <rect width="100" height="100" fill={`url(#lg-${id})`} />
      <rect width="100" height="100" fill={`url(#bl-${id})`} />
      <circle
        cx={arcX}
        cy={arcY}
        r={arcR}
        fill="none"
        stroke={ink ? "#ffffff" : "#0b0b0a"}
        strokeOpacity={ink ? "0.05" : "0.04"}
        strokeWidth="0.4"
      />
      <rect width="100" height="100" fill="transparent" filter={`url(#n-${id})`} />
      <rect
        x="0.4"
        y="0.4"
        width="99.2"
        height="99.2"
        fill="none"
        stroke={ink ? "#ffffff" : "#0b0b0a"}
        strokeOpacity="0.07"
        strokeWidth="0.4"
      />
    </svg>
  );
}
