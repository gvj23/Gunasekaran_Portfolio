import SectionHeading from "./SectionHeading";
import { education } from "../data/content";
import styles from "./Education.module.css";

export default function Education() {
  return (
    <section id="education" className={styles.section}>
      <SectionHeading index="05" title="education" />
      {education.map((entry) => (
        <div key={entry.degree} className={styles.row}>
          <span className={styles.degree}>{entry.degree}</span>
          <span className={styles.school}>{entry.school}</span>
        </div>
      ))}
    </section>
  );
}
