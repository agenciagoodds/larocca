import styles from "./SectionDecorations.module.css";

type SectionDecorationsProps = {
  variant?: "light" | "dark";
};

export function SectionDecorations({ variant = "light" }: SectionDecorationsProps) {
  return (
    <div className={`${styles.decorations} ${styles[variant]}`} aria-hidden="true">
      <svg className={styles.curveBottomLeft} viewBox="0 0 500 500">
        <circle cx="0" cy="500" r="420" fill="none" stroke="currentColor" strokeWidth="1" />
      </svg>
      <svg className={styles.curveTopRight} viewBox="0 0 500 500">
        <circle cx="500" cy="0" r="420" fill="none" stroke="currentColor" strokeWidth="1" />
      </svg>
    </div>
  );
}
