import React from "react";
import styles from "./KpiCard.module.css";

interface KpiCardProps {
  label: string;
  value: string;
  sub?: string;
  subColor?: string;
}

const KpiCard: React.FC<KpiCardProps> = ({ label, value, sub, subColor }) => {
  return (
    <div className={styles.card}>
      <div className={styles.label}>{label}</div>
      <div className={styles.value}>{value}</div>
      {sub && (
        <div className={styles.sub} style={{ color: subColor }}>
          {sub}
        </div>
      )}
    </div>
  );
};

export default KpiCard;
