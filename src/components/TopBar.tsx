import { useState } from "react";
import styles from "./TopBar.module.css";

const NAV_ITEMS = [
  { href: "#about", label: "about" },
  { href: "#stack", label: "stack" },
  { href: "#log", label: "log" },
  { href: "#incidents", label: "incidents" },
  { href: "#connect", label: "connect" },
];

export default function TopBar() {
  const [open, setOpen] = useState(false);

  return (
    <div className={styles.topbar}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          gunasekaran<span>.sys</span>
        </div>
        <nav className={`${styles.nav} ${open ? styles.navOpen : ""}`}>
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
        </nav>
        <div className={styles.right}>
          <div className={styles.statusPill}>
            <span className={styles.statusDot} />
            online
          </div>
          <button
            className={styles.menuToggle}
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
          >
            ☰
          </button>
        </div>
      </div>
    </div>
  );
}
