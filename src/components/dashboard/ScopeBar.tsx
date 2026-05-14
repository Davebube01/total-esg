import React from "react";
import styles from "./ScopeBar.module.css";

interface ScopeBarProps {
  label: string;
  pct: number;
  color: string;
  value: number;
  badgeBg: string;
  badgeColor: string;
}

const ScopeBar: React.FC<ScopeBarProps> = ({
  label,
  pct,
  color,
  value,
  badgeBg,
  badgeColor,
}) => {
  return (
    <div className={styles.container}>
      <span
        className={styles.badge}
        style={{ background: badgeBg, color: badgeColor }}
      >
        {label}
      </span>
      <div className={styles.barContainer}>
        <div
          className={styles.bar}
          style={{ width: `${pct}%`, background: color }}
        />
      </div>
      <span className={styles.value}>{value.toLocaleString()}</span>
    </div>
  );
};

export default ScopeBar;
