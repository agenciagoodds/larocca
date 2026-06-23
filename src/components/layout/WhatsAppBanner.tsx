import styles from "./WhatsAppBanner.module.css";

type WhatsAppBannerProps = {
  text: string;
  buttonLabel: string;
  href: string;
};

export function WhatsAppBanner({ text, buttonLabel, href }: WhatsAppBannerProps) {
  return (
    <div className={styles.banner}>
      <div className={styles.inner}>
        <p className={styles.text}>{text}</p>
        <a href={href} className={styles.button} target="_blank" rel="noreferrer">
          <WhatsAppIcon />
          {buttonLabel}
        </a>
      </div>
    </div>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={styles.icon}>
      <path
        fill="currentColor"
        d="M16 2.7A13.3 13.3 0 0 0 2.7 16c0 2.2.6 4.2 1.5 6.1L2 30l8.1-2.1A13.1 13.1 0 0 0 16 29.3 13.3 13.3 0 1 0 16 2.7zm6.8 18.7c-.3.7-1.5 1.4-2 1.5-.5.1-1.1.2-1.8-.1-.4-.2-1.4-.4-2.6-1.1-2.3-1.4-3.8-3.1-4.3-4-.4-.8-.5-1.6 0-2.2.2-.3.5-.5.8-.6.2 0 .4 0 .6.2.3.3.6.8.7 1.1.2.3.2.5.1.7s-.1.3-.2.5c0 .1-.1.2.1.5.2.4.6.8 1.2 1.3.9.8 1.6 1.1 2 .8.2-.1.4-.5.6-.7.2-.2.3-.3.5-.2.2 0 .7.3 1.2.8.5.4.7.7.7.9.1.2.1.5-.1.9z"
      />
    </svg>
  );
}
