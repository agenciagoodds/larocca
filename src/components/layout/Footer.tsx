import Image from "next/image";
import Link from "next/link";
import type { SiteContent } from "@/lib/site-content";
import { FooterYear } from "./FooterYear";
import styles from "./Footer.module.css";

type FooterProps = {
  brand: SiteContent["brand"];
  contact: SiteContent["contact"];
  badges: SiteContent["shared"]["footerBadges"];
  navigation: SiteContent["navigation"];
  logoUrl: string;
};

const navMap: Record<string, string> = {
  home: "/",
  "quem-somos": "/quem-somos",
  produtos: "/produtos",
  contato: "/#contato",
};

export function Footer({ brand, contact, badges, navigation, logoUrl }: FooterProps) {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.top}>
          <div className={styles.mainRow}>
            <Link href="/" className={styles.logoLink}>
              <Image
                src={logoUrl}
                alt={brand.name}
                width={313}
                height={313}
                quality={100}
                className={styles.logo}
                sizes="140px"
              />
            </Link>

            <nav className={styles.nav} aria-label="Rodapé">
              {navigation.map((item) => (
                <Link key={item.slug} href={navMap[item.slug] ?? "/"} className={styles.navLink}>
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className={styles.contact}>
              <a href={contact.phone.url} className={styles.contactLink}>
                {contact.phone.display}
              </a>
              <a
                href={contact.whatsapp.urlWithMessage}
                className={styles.contactLink}
                target="_blank"
                rel="noreferrer"
              >
                {contact.whatsapp.number}
              </a>
              <a href={contact.email.url} className={styles.contactLink}>
                {contact.email.address}
              </a>
              <a
                href={contact.instagram.url}
                className={styles.contactLink}
                target="_blank"
                rel="noreferrer"
              >
                {contact.instagram.handle}
              </a>
            </div>
          </div>

          <div className={styles.brandMeta}>
            <p className={styles.tagline}>{brand.tagline}</p>
            <p className={styles.location}>{contact.location}</p>
          </div>
        </div>

        <div className={styles.badges}>
          {badges.map((badge) => (
            <Image
              key={badge.file}
              src={badge.url}
              alt={badge.alt}
              width={740}
              height={158}
              className={styles.badge}
              sizes="320px"
            />
          ))}
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>
            {brand.name} © <FooterYear />. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
