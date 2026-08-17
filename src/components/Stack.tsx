import SectionHeading from "./SectionHeading";
import { stack } from "../data/content";
import styles from "./Stack.module.css";

export default function Stack() {
  return (
    <section id="stack" className={styles.section}>
      <SectionHeading index="02" title="stack" />
      <div className={styles.grid}>
        {stack.map((category) => (
          <div key={category.name} className={styles.cat}>
            <div className={styles.catName}>{category.name}</div>
            <div className={styles.tagRow}>
              {category.tags.map((tag) => (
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
