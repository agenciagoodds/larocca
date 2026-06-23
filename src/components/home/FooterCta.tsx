import Link from "next/link";
import { preventWidows } from "@/lib/text";
import type { SiteContent } from "@/lib/site-content";
import styles from "./FooterCta.module.css";

type FooterCtaProps = {
  cta: SiteContent["shared"]["footerCta"];
};

export function FooterCta({ cta }: FooterCtaProps) {
  return (
    <section id="contato" className={styles.section} aria-labelledby="footer-cta-title">
      <div className={styles.container}>
        <p className={styles.eyebrow}>{cta.eyebrow}</p>
        <h2 id="footer-cta-title" className={styles.title}>
          {cta.title}
        </h2>
        <p className={`${styles.message} widowSafe`}>{preventWidows(cta.message)}</p>
        <Link href={cta.href} className={styles.cta} target="_blank" rel="noreferrer">
          {cta.buttonLabel}
        </Link>
      </div>
    </section>
  );
}
