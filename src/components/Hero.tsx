import { useEffect, useState } from "react";
import { CAREER_START, incidents, deploymentLog } from "../data/content";
import styles from "./Hero.module.css";

function useTypedText(fullText: string, speedMs = 90): string {
  const [typed, setTyped] = useState("");

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) {
      setTyped(fullText);
      return;
    }

    let i = 0;
    const interval = setInterval(() => {
      i += 1;
      setTyped(fullText.slice(0, i));
      if (i >= fullText.length) clearInterval(interval);
    }, speedMs);

    return () => clearInterval(interval);
  }, [fullText, speedMs]);

  return typed;
}

function formatUptime(ms: number): string {
  const totalSeconds = Math.floor(ms / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const pad = (n: number) => n.toString().padStart(2, "0");
  return `${days}d ${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
}

function useCareerUptime(startDate: Date): string {
  const [uptime, setUptime] = useState(() =>
    formatUptime(Date.now() - startDate.getTime())
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setUptime(formatUptime(Date.now() - startDate.getTime()));
    }, 1000);
    return () => clearInterval(timer);
  }, [startDate]);

  return uptime;
}

export default function Hero() {
  const typedCommand = useTypedText("whoami");
  const uptime = useCareerUptime(CAREER_START);

  return (
    <div className={styles.hero}>
      <div className={styles.terminal}>
        <div className={styles.terminalBar}>
          <span className={`${styles.dot} ${styles.dotR}`} />
          <span className={`${styles.dot} ${styles.dotY}`} />
          <span className={`${styles.dot} ${styles.dotG}`} />
          <span className={styles.terminalTitle}>root@career:~</span>
        </div>
        <div className={styles.terminalBody}>
          <div className={styles.promptLine}>
            <span className={styles.sym}>$</span>{" "}
            <span className={styles.cmd}>{typedCommand}</span>
            <span className={styles.cursor} />
          </div>

          <div className={styles.heroName}>K Gunasekaran</div>
          <p className={styles.heroRole}>
            Software Engineer — full-stack development, Python automation,
            and Linux / DevOps systems work. Currently building at Samgnya
            Technologies.
          </p>

          <div className={styles.heroCta}>
            <a href="mailto:gunak305@gmail.com" className={`${styles.btn} ${styles.btnPrimary}`}>
              get in touch
            </a>
            <a
              href="https://github.com/gvj23"
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.btn} ${styles.btnGhost}`}
            >
              github ↗
            </a>
            <a
              href="https://linkedin.com/in/gunasekaran-k307"
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.btn} ${styles.btnGhost}`}
            >
              linkedin ↗
            </a>
          </div>

          <div className={styles.uptimeRow}>
            <div className={styles.uptimeItem}>
              <div className={styles.uptimeLabel}>CAREER UPTIME</div>
              <div className={styles.uptimeValue}>{uptime}</div>
            </div>
            <div className={styles.uptimeItem}>
              <div className={styles.uptimeLabel}>DEPLOYMENTS</div>
              <div className={styles.uptimeValue}>
                {deploymentLog.length} roles
              </div>
            </div>
            <div className={styles.uptimeItem}>
              <div className={styles.uptimeLabel}>INCIDENTS RESOLVED</div>
              <div className={styles.uptimeValue}>{incidents.length}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
