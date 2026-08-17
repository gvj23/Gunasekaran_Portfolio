import { useState } from "react";
import SectionHeading from "./SectionHeading";
import { connectLinks } from "../data/content";
import styles from "./Connect.module.css";

export default function Connect() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  async function handleCopy(key: string, value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey((current) => (current === key ? null : current)), 1500);
    } catch {
      // clipboard not available; fail silently
    }
  }

  return (
    <section id="connect" className={styles.section}>
      <SectionHeading index="06" title="connect" />
      <div className={styles.panel}>
        {connectLinks.map((link) => (
          <div key={link.key} className={styles.row}>
            <span className={styles.key}>{link.key}</span>
            <span className={styles.val}>
              {link.href ? (
                <a href={link.href} target={link.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
                  {link.value}
                </a>
              ) : (
                link.value
              )}
              {link.copyable && (
                <button
                  className={styles.copyBtn}
                  onClick={() => handleCopy(link.key, link.value)}
                >
                  {copiedKey === link.key ? "copied" : "copy"}
                </button>
              )}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
