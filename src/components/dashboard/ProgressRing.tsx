import React from "react";
import styles from "./ProgressRing.module.css";
import { THEME } from "@/constants/theme";

interface ProgressRingProps {
  pct: number;
}

const ProgressRing: React.FC<ProgressRingProps> = ({ pct }) => {
  const r = 20;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - pct / 100);

  return (
    <div className={styles.container}>
      <svg width={52} height={52} viewBox="0 0 52 52" className={styles.svg}>
        <circle
          cx={26}
          cy={26}
          r={r}
          className={styles.track}
          strokeWidth={5}
        />
        <circle
          cx={26}
          cy={26}
          r={r}
          className={styles.progress}
          stroke={THEME.COLORS.NAVY}
          strokeWidth={5}
          strokeDasharray={circ.toFixed(1)}
          strokeDashoffset={offset.toFixed(1)}
        />
      </svg>
      <div className={styles.label}>{pct}%</div>
    </div>
  );
};

export default ProgressRing;
