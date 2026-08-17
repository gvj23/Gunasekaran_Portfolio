import SectionHeading from "./SectionHeading";
import styles from "./About.module.css";

export default function About() {
  return (
    <section id="about" className={styles.section}>
      <SectionHeading index="01" title="about" />
      <p className={styles.text}>
        I work across the stack — React and Spring Boot on the front, Python
        automation and Linux systems underneath. Three years in, I've shipped
        production APIs, automated enterprise workflows across Zoho and
        biometric systems, and kept servers and GPU clusters running when
        they didn't want to. I like the parts of engineering that sit
        between "the code works" and "the system works" — deployment,
        integration, and the boring reliability work that makes both
        possible.
      </p>
    </section>
  );
}
