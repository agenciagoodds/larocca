import Link from "next/link";
import styles from "./Button.module.css";

type ButtonVariant = "primary" | "outline" | "ghost" | "whatsapp";
type ButtonSize = "md" | "lg";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  external?: boolean;
  className?: string;
};

export function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  external = false,
  className = "",
}: ButtonProps) {
  const classNames = [styles.button, styles[variant], styles[size], className]
    .filter(Boolean)
    .join(" ");

  if (external || href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:")) {
    return (
      <a
        href={href}
        className={classNames}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noreferrer noopener" : undefined}
      >
        <span className={styles.label}>{children}</span>
        <span className={styles.shine} aria-hidden="true" />
      </a>
    );
  }

  return (
    <Link href={href} className={classNames}>
      <span className={styles.label}>{children}</span>
      <span className={styles.shine} aria-hidden="true" />
    </Link>
  );
}
