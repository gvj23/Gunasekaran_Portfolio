import styles from "./Footer.module.css";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className={styles.footer}>
      built by K Gunasekaran · last deployed {year}
    </footer>
  );
}
