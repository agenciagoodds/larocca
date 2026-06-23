import Link from "next/link";
import { HERO_ITALY_IMAGE, HERO_ITALY_VIDEO } from "@/lib/assets";
import { preventWidows, splitLines } from "@/lib/text";
import type { SiteContent } from "@/lib/site-content";
import { HeroNav } from "./HeroNav";
import styles from "./Hero.module.css";

type HeroProps = {
  hero: SiteContent["pages"]["home"]["hero"];
  brand: SiteContent["brand"];
  navigation: SiteContent["navigation"];
  logoUrl: string;
  whatsappUrl: string;
};

export function Hero({ hero, brand, navigation, logoUrl, whatsappUrl }: HeroProps) {
  const titleLines = splitLines(hero.title);
  const mobileTitleLines = getMobileTitleLines(titleLines);
  const descriptionLines = splitLines(hero.description).map((line) => preventWidows(line));

  return (
    <section className={styles.hero} aria-label="Apresentação">
      <video
        className={styles.background}
        autoPlay
        muted
        loop
        playsInline
        poster={HERO_ITALY_IMAGE}
        aria-hidden="true"
      >
        <source src={HERO_ITALY_VIDEO} type="video/mp4" />
      </video>

      <div className={styles.overlay} aria-hidden="true" />

      <HeroNav
        brand={brand}
        navigation={navigation}
        logoUrl={logoUrl}
        whatsappUrl={whatsappUrl}
      />

      <div className={styles.content}>
        <h1 className={styles.title}>
          <span className={styles.titleDesktop}>
            {titleLines.map((line) => (
              <span key={line} className={styles.titleLine}>
                {line}
              </span>
            ))}
          </span>
          <span className={styles.titleMobile}>
            {mobileTitleLines.map((line) => (
              <span key={line} className={styles.titleLine}>
                {line}
              </span>
            ))}
          </span>
        </h1>

        <p className={styles.subtitle}>
          {descriptionLines.map((line) => (
            <span key={line} className={styles.subtitleLine}>
              {line}
            </span>
          ))}
        </p>

        <Link href="/#sobre" className={styles.exploreButton}>
          Explore
        </Link>
      </div>
    </section>
  );
}

function getMobileTitleLines(lines: string[]): string[] {
  if (lines.length >= 2 && lines[0].endsWith(" para")) {
    return [lines[0].slice(0, -5), `para ${lines.slice(1).join(" ")}`];
  }

  return lines;
}
