import SectionHeading from "./SectionHeading";
import { incidents } from "../data/content";
import styles from "./Incidents.module.css";

export default function Incidents() {
  return (
    <section id="incidents" className={styles.section}>
      <SectionHeading index="04" title="incident reports" />
      <div className={styles.grid}>
        {incidents.map((incident) => (
          <div key={incident.id} className={styles.card}>
            <div className={styles.top}>
              <div>
                <div className={styles.id}>
                  {incident.id} · {incident.severity}
                </div>
                <div className={styles.title}>{incident.title}</div>
              </div>
              <div className={styles.status}>{incident.status}</div>
            </div>
            <p className={styles.desc}>{incident.description}</p>
            <div className={styles.stackTags}>
              {incident.stack.map((tag) => (
                <span key={tag} className={styles.tag}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
