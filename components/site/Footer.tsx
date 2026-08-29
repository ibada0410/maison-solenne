import Link from "next/link";
import type { FooterConfig, SiteMeta } from "@/content/types";
import { AssayMark } from "@/components/ui/AssayMark";
import { NewsletterField } from "./NewsletterField";
import styles from "./Footer.module.css";

export function Footer({ site, footer }: { site: SiteMeta; footer: FooterConfig }) {
  const year = new Date().getFullYear();
  return (
    <footer className={styles.footer}>
      <div className="u-container">
        <div className={styles.top}>
          <div className={styles.mark}>
            <span className={styles.wordmark}>{site.wordmark}</span>
            <p className={styles.note}>{footer.note}</p>
            <NewsletterField />
          </div>

          <nav className={styles.cols} aria-label="Footer">
            {footer.columns.map((col) => (
              <div key={col.heading} className={styles.col}>
                <span className="u-eyebrow">{col.heading}</span>
                <ul>
                  {col.links.map((l) => (
                    <li key={l.href + l.label}>
                      <Link href={l.href} className="u-underline">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <hr className="u-rule" />

        <div className={styles.bottom}>
          <p className={styles.legalNote}>
            <AssayMark size={14} letter="M" title={`${site.legalName}, ${year}`} />
            <span>
              {site.legalName}, {year}. Made in {site.founded}.
            </span>
          </p>
          <ul className={styles.legal}>
            {footer.legal.map((l) => (
              <li key={l.label}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
            {footer.social.map((l) => (
              <li key={l.label}>
                <a href={l.href} target="_blank" rel="noreferrer noopener">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
