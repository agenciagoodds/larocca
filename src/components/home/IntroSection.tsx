import Image from "next/image";
import Link from "next/link";
import type { SiteContent } from "@/lib/site-content";
import { preventWidows } from "@/lib/text";
import styles from "./IntroSection.module.css";

type IntroSectionProps = {
  intro: SiteContent["pages"]["home"]["intro"];
};

function toAppPath(href: string): string {
  return href.replace(/\.html$/, "");
}

export function IntroSection({ intro }: IntroSectionProps) {
  const titleWords = intro.title.trim().split(/\s+/);
  const titleLead = titleWords.slice(0, -1).join(" ");
  const titleAccent = titleWords.at(-1) ?? intro.title;
  const summary = intro.summary ?? intro.text.split("\n")[0];

  return (
    <section id="sobre" className={styles.section} aria-labelledby="intro-title">
      <div className={styles.backdrop} aria-hidden="true" />

      <div className={styles.decorations} aria-hidden="true">
        <svg className={styles.curveBottomLeft} viewBox="0 0 500 500">
          <circle cx="0" cy="500" r="420" fill="none" stroke="currentColor" strokeWidth="1" />
        </svg>

        <svg className={styles.curveTopRight} viewBox="0 0 500 500">
          <circle cx="500" cy="0" r="420" fill="none" stroke="currentColor" strokeWidth="1" />
        </svg>
      </div>

      <div className={styles.container}>
        <p className={styles.eyebrow}>Sobre nós</p>

        <div className={styles.anchor} aria-hidden="true">
          <span className={styles.anchorLine} />
          <span className={styles.anchorDot} />
        </div>

        <figure className={styles.imageWrap}>
          <Image
            src={intro.image.url}
            alt={intro.image.alt}
            width={830}
            height={1024}
            quality={100}
            className={styles.image}
            sizes="(max-width: 640px) 240px, 300px"
          />
        </figure>

        <h2 id="intro-title" className={styles.title}>
          {titleLead}{" "}
          <span className={styles.titleAccent}>{titleAccent}</span>
        </h2>

        <p className={`${styles.highlight} widowSafe`}>{preventWidows(intro.highlight)}</p>

        <p className={`${styles.summary} widowSafe`}>{preventWidows(summary)}</p>

        <Link href={toAppPath(intro.cta.href)} className={styles.cta}>
          {intro.cta.label}
        </Link>
      </div>
    </section>
  );
}
