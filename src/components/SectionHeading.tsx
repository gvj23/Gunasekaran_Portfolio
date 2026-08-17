import styles from "./SectionHeading.module.css";

interface Props {
  index: string;
  title: string;
}

export default function SectionHeading({ index, title }: Props) {
  return (
    <div className={styles.head}>
      <span className={styles.index}>{index}</span>
      <span className={styles.title}>{title}</span>
      <span className={styles.line} />
    </div>
  );
}
