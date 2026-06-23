import Image from "next/image";
import Link from "next/link";
import { preventWidows, splitLines } from "@/lib/text";
import type { SiteContent } from "@/lib/site-content";
import styles from "./ProductsPreview.module.css";

type ProductsPreviewProps = {
  section: SiteContent["pages"]["home"]["productsPreview"];
};

function toAppPath(href: string): string {
  return href.replace(/\.html$/, "");
}

export function ProductsPreview({ section }: ProductsPreviewProps) {
  return (
    <section id="produtos" className={styles.section} aria-labelledby="products-title">
      <div className={styles.container}>
        <header className={styles.header}>
          <div className={styles.headerMain}>
            <p className={styles.eyebrow}>Catálogo</p>
            <h2 id="products-title" className={styles.title}>
              {section.title}
            </h2>
          </div>
          <p className={`${styles.subtitle} widowSafe`}>{preventWidows(section.subtitle)}</p>
        </header>

        <div className={styles.grid}>
          {section.items.map((product) => (
            <article key={product.id} className={styles.card}>
              <Link href={toAppPath(product.cta.href)} className={styles.imageLink}>
                <div className={styles.imageWrap}>
                  <Image
                    src={product.image.url}
                    alt={product.image.alt}
                    fill
                    className={styles.image}
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
              </Link>

              <div className={styles.content}>
                <h3 className={styles.name}>{product.name}</h3>
                <div className={styles.description}>
                  {splitLines(product.description).map((line) => (
                    <p key={line} className="widowSafe">
                      {preventWidows(line)}
                    </p>
                  ))}
                </div>
                <Link href={toAppPath(product.cta.href)} className={styles.cta}>
                  {product.cta.label}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
