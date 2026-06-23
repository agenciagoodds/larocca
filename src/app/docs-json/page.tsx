import type { Metadata } from "next";
import { getSiteContent } from "@/lib/site-content";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Site Content JSON | La Rocca Comex",
  description: "Conteúdo extraído do site laroccacomex.com.br para uso na nova versão.",
};

export default function DocsJsonPage() {
  const content = getSiteContent();
  const json = JSON.stringify(content, null, 2);

  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <h1 className={styles.title}>Site Content JSON</h1>
        <p className={styles.subtitle}>
          Dados extraídos de{" "}
          <a href={content.meta.source} target="_blank" rel="noreferrer">
            {content.meta.source}
          </a>{" "}
          em {content.meta.extractedAt}.
        </p>
        <p className={styles.apiHint}>
          API: <code>/api/site-content</code>
        </p>
      </header>

      <pre className={styles.json}>{json}</pre>
    </main>
  );
}
