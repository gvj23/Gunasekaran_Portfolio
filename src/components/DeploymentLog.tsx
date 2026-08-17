import SectionHeading from "./SectionHeading";
import { deploymentLog } from "../data/content";
import styles from "./DeploymentLog.module.css";

export default function DeploymentLog() {
  return (
    <section id="log" className={styles.section}>
      <SectionHeading index="03" title="deployment log" />
      {deploymentLog.map((entry) => (
        <div key={entry.org} className={styles.entry}>
          <div className={styles.ts}>{entry.timestamp}</div>
          <div className={styles.role}>{entry.role}</div>
          <div className={styles.org}>{entry.org}</div>
          <ul className={styles.bullets}>
            {entry.bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
