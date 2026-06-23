import { preventWidows } from "@/lib/text";
import type { SiteContent } from "@/lib/site-content";
import styles from "./VideoBanner.module.css";

type VideoBannerProps = {
  video: SiteContent["pages"]["home"]["bannerVideo"];
};

export function VideoBanner({ video }: VideoBannerProps) {
  return (
    <section className={styles.section} aria-label="Vídeo institucional">
      <div className={styles.container}>
        <div className={styles.header}>
          <p className={styles.eyebrow}>{video.eyebrow}</p>
          <p className={`${styles.caption} widowSafe`}>{preventWidows(video.caption)}</p>
        </div>

        <div className={styles.frame}>
          <video className={styles.video} src={video.url} autoPlay muted loop playsInline />
        </div>
      </div>
    </section>
  );
}
