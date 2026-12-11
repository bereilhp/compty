import styles from "./SiteHeader.module.css";

export default function SiteHeader() {
  return (
    <header className={styles.header}>
      <a className={styles.brand} href="/" aria-label="Compty home">
        <img className={styles.mark} src="/icon.svg" alt="" />
        <span>Compty</span>
      </a>
      <div className={styles.headerActions}>
        <span className={styles.independenceNote}>
          Not affiliated with CompTIA
        </span>
        <a
          aria-label="Compty on GitHub"
          className={styles.githubLink}
          href="https://github.com/bereilhp/compty"
          rel="noreferrer"
          target="_blank"
        >
          <img className={styles.githubMark} src="/gh-logo.svg" alt="" />
        </a>
      </div>
    </header>
  );
}
