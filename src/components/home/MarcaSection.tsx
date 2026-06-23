import Image from "next/image";
import { SectionDecorations } from "@/components/ui/SectionDecorations";
import { preventWidows, splitParagraphs } from "@/lib/text";
import type { SiteContent } from "@/lib/site-content";
import styles from "./MarcaSection.module.css";

type MarcaSectionProps = {
  section: SiteContent["pages"]["home"]["marcaSection"];
};

export function MarcaSection({ section }: MarcaSectionProps) {
  const paragraphs = splitParagraphs(section.description);
  const bodyParagraphs = paragraphs.filter((paragraph) => paragraph !== section.highlight);

  return (
    <section className={styles.section} aria-labelledby="marca-title">
      <SectionDecorations variant="dark" />

      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.copy}>
            <p className={styles.eyebrow}>{section.eyebrow}</p>
            <h2 id="marca-title" className={styles.title}>
              {section.title}
            </h2>

            <div className={styles.text}>
              {bodyParagraphs.map((paragraph) => (
                <p key={paragraph} className="widowSafe">
                  {preventWidows(paragraph)}
                </p>
              ))}
            </div>

            <p className={`${styles.highlight} widowSafe`}>{preventWidows(section.highlight)}</p>

            <ul className={styles.tags}>
              {section.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </div>

          <figure className={styles.visual}>
            <Image
              src={section.backgroundImage.url}
              alt={section.backgroundImage.alt}
              fill
              className={styles.image}
              sizes="(max-width: 900px) 100vw, 42vw"
            />
          </figure>
        </div>
      </div>
    </section>
  );
}
