import Image from "next/image";
import styles from "./SiteHeader.module.css";

export default function SiteHeader() {
  return (
    <header className={styles.header}>
      <a className={styles.brand} href="/" aria-label="Compty home">
        <Image
          alt=""
          className={styles.mark}
          height={30}
          loading="eager"
          src="/icon.svg"
          width={30}
        />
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
          <Image
            alt=""
            className={styles.githubMark}
            height={25}
            src="/gh-logo.svg"
            width={25}
          />
        </a>
      </div>
    </header>
  );
}
