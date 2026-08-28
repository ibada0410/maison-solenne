import Link from "next/link";
import { cn } from "@/lib/utils";
import styles from "./ArrowLink.module.css";

type Props = {
  href: string;
  children: React.ReactNode;
  /** Match the ground it sits on. */
  tone?: "ink" | "ivory" | "champagne";
  className?: string;
  cursor?: string;
};

/** The house's standard call to action: a tracked label and a rule that draws out on hover. */
export function ArrowLink({ href, children, tone = "ink", className, cursor = "view" }: Props) {
  return (
    <Link href={href} className={cn(styles.link, styles[tone], className)} data-cursor={cursor}>
      <span className={styles.label}>{children}</span>
      <span className={styles.rule} aria-hidden />
    </Link>
  );
}
