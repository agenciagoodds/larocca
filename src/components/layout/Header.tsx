"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { SiteContent } from "@/lib/site-content";
import styles from "./Header.module.css";

type HeaderProps = {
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

export function Header({ brand, navigation, logoUrl, whatsappUrl }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}>
      <div className={styles.inner}>
        <Link href="/" className={styles.logo} onClick={() => setMenuOpen(false)}>
          <Image src={logoUrl} alt={brand.name} width={180} height={72} priority className={styles.logoImage} />
        </Link>

        <nav className={`${styles.nav} ${menuOpen ? styles.navOpen : ""}`} aria-label="Principal">
          {navigation.map((item) => (
            <Link
              key={item.slug}
              href={navMap[item.slug] ?? "/"}
              className={styles.navLink}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <a href={whatsappUrl} className={styles.navCta} target="_blank" rel="noreferrer">
            Cotação
          </a>
        </nav>

        <button
          type="button"
          className={`${styles.menuToggle} ${menuOpen ? styles.menuToggleOpen : ""}`}
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
