"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { SiteContent } from "@/lib/site-content";
import styles from "./HeroNav.module.css";

type HeroNavProps = {
  brand: SiteContent["brand"];
  navigation: SiteContent["navigation"];
  logoUrl: string;
  whatsappUrl: string;
};

const navMap: Record<string, string> = {
  home: "/",
  "quem-somos": "/#sobre",
  produtos: "/#produtos",
  contato: "/#contato",
};

export function HeroNav({ brand, navigation, logoUrl, whatsappUrl }: HeroNavProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <div className={`${styles.topBar} ${menuOpen ? styles.topBarOpen : ""}`}>
        <Link href="/" className={styles.logoBlock} onClick={() => setMenuOpen(false)}>
          <Image
            src={logoUrl}
            alt={brand.name}
            width={313}
            height={313}
            quality={100}
            priority
            className={styles.logoMark}
            sizes="(max-width: 640px) 130px, 180px"
          />
        </Link>

        <button
          type="button"
          className={`${styles.menuButton} ${menuOpen ? styles.menuButtonOpen : ""}`}
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className={styles.menuCircle} aria-hidden="true" />
          <span className={styles.menuIcon} aria-hidden="true">
            <span className={styles.menuLine} />
            <span className={styles.menuLine} />
          </span>
        </button>
      </div>

      <nav className={`${styles.menuOverlay} ${menuOpen ? styles.menuOverlayOpen : ""}`} aria-label="Principal">
        <div className={styles.menuPanel}>
          {navigation.map((item) => (
            <Link
              key={item.slug}
              href={navMap[item.slug] ?? "/"}
              className={styles.menuLink}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <a
            href={whatsappUrl}
            className={styles.menuWhatsapp}
            target="_blank"
            rel="noreferrer"
            onClick={() => setMenuOpen(false)}
          >
            WhatsApp
          </a>
        </div>
      </nav>
    </>
  );
}
