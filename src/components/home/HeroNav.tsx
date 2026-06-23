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

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <div className={styles.topBar}>
        <Link href="/" className={styles.logoBlock} onClick={closeMenu}>
          <span className={styles.logoWrap}>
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
            <span className={styles.flag} aria-hidden="true">
              <span className={`${styles.flagStripe} ${styles.flagGreen}`} />
              <span className={`${styles.flagStripe} ${styles.flagWhite}`} />
              <span className={`${styles.flagStripe} ${styles.flagRed}`} />
            </span>
          </span>
        </Link>

        {!menuOpen && (
          <button
            type="button"
            className={styles.menuButton}
            aria-label="Abrir menu"
            aria-expanded={false}
            onClick={() => setMenuOpen(true)}
          >
            <span className={styles.menuCircle} aria-hidden="true" />
            <span className={styles.menuIcon} aria-hidden="true">
              <span className={styles.menuLine} />
              <span className={styles.menuLine} />
              <span className={styles.menuLine} />
            </span>
          </button>
        )}
      </div>

      <nav
        className={`${styles.menuOverlay} ${menuOpen ? styles.menuOverlayOpen : ""}`}
        aria-label="Principal"
        aria-hidden={!menuOpen}
        onClick={closeMenu}
      >
        <div className={styles.menuPanel} onClick={(event) => event.stopPropagation()}>
          {navigation.map((item) => (
            <Link
              key={item.slug}
              href={navMap[item.slug] ?? "/"}
              className={styles.menuLink}
              onClick={closeMenu}
            >
              {item.label}
            </Link>
          ))}
          <a
            href={whatsappUrl}
            className={styles.menuWhatsapp}
            target="_blank"
            rel="noreferrer"
            onClick={closeMenu}
          >
            WhatsApp
          </a>
        </div>
      </nav>

      {menuOpen && (
        <button
          type="button"
          className={`${styles.menuButton} ${styles.menuButtonOpen}`}
          aria-label="Fechar menu"
          aria-expanded={true}
          onClick={closeMenu}
        >
          <span className={styles.menuCircle} aria-hidden="true" />
          <span className={styles.menuIcon} aria-hidden="true">
            <span className={styles.menuLine} />
            <span className={styles.menuLine} />
            <span className={styles.menuLine} />
          </span>
        </button>
      )}
    </>
  );
}
