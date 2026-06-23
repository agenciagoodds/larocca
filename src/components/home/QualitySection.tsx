import Image from "next/image";
import { preventWidows, splitParagraphs } from "@/lib/text";
import type { SiteContent } from "@/lib/site-content";
import styles from "./QualitySection.module.css";

type QualitySectionProps = {
  section: SiteContent["pages"]["home"]["qualityInfo"];
};

export function QualitySection({ section }: QualitySectionProps) {
  const paragraphs = splitParagraphs(section.text);

  return (
    <section className={styles.section} aria-labelledby="quality-title">
      <div className={styles.container}>
        <figure className={styles.visual}>
          <Image
            src={section.backgroundImage.url}
            alt={section.backgroundImage.alt}
            fill
            className={styles.image}
            sizes="(max-width: 900px) 100vw, 46vw"
          />
        </figure>

        <div className={styles.copy}>
          <p className={styles.eyebrow}>{section.eyebrow}</p>
          <h2 id="quality-title" className={styles.srOnly}>
            {section.eyebrow}
          </h2>

          <div className={styles.text}>
            {paragraphs.map((paragraph) => (
              <p key={paragraph} className="widowSafe">
                {paragraph.startsWith(section.highlight) ? (
                  <>
                    <strong>{section.highlight}</strong>
                    {preventWidows(paragraph.slice(section.highlight.length))}
                  </>
                ) : (
                  preventWidows(paragraph)
                )}
              </p>
            ))}
          </div>

          <ul className={styles.list}>
            {section.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
