import styles from "./SiteHeader.module.css";

export default function SiteHeader() {
  return (
    <header className={styles.header}>
      <a className={styles.brand} href="/" aria-label="Compty home">
        <img className={styles.mark} src="/icon.svg" alt="" />
        <span>Compty</span>
      </a>
      <span className={styles.independenceNote}>
        Not affiliated with CompTIA
      </span>
    </header>
  );
}
