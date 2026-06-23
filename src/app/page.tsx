import { Footer } from "@/components/layout/Footer";
import { StickyHeader } from "@/components/layout/StickyHeader";
import { FooterCta } from "@/components/home/FooterCta";
import { Hero } from "@/components/home/Hero";
import { IntroSection } from "@/components/home/IntroSection";
import { MarcaSection } from "@/components/home/MarcaSection";
import { ProductsPreview } from "@/components/home/ProductsPreview";
import { QualitySection } from "@/components/home/QualitySection";
import { VideoBanner } from "@/components/home/VideoBanner";
import { HEADER_LOGO, HERO_LOGO } from "@/lib/assets";
import { getSiteContent } from "@/lib/site-content";
import styles from "./page.module.css";

export default function HomePage() {
  const content = getSiteContent();
  const { home } = content.pages;

  return (
    <div className={styles.page}>
      <StickyHeader
        brand={content.brand}
        navigation={content.navigation}
        logoUrl={HEADER_LOGO}
        whatsappUrl={content.contact.whatsapp.urlWithMessage}
      />

      <main>
        <Hero
          hero={home.hero}
          brand={content.brand}
          navigation={content.navigation}
          logoUrl={HERO_LOGO}
          whatsappUrl={content.contact.whatsapp.urlWithMessage}
        />
        <IntroSection intro={home.intro} />
        <ProductsPreview section={home.productsPreview} />
        <MarcaSection section={home.marcaSection} />
        <QualitySection section={home.qualityInfo} />
        <VideoBanner video={home.bannerVideo} />
        <FooterCta cta={content.shared.footerCta} />
      </main>

      <Footer
        brand={content.brand}
        contact={content.contact}
        badges={content.shared.footerBadges}
        navigation={content.navigation}
        logoUrl={HERO_LOGO}
      />
    </div>
  );
}
