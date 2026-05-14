import React from "react";
import styles from "./Badge.module.css";
import { THEME } from "@/constants/theme";

interface BadgeProps {
  type: "scope" | "status";
  value: string;
}

const Badge: React.FC<BadgeProps> = ({ type, value }) => {
  if (type === "scope") {
    const scopeStyles: Record<string, React.CSSProperties> = {
      "Scope 1": {
        background: THEME.COLORS.LIGHT_NAVY,
        color: THEME.COLORS.NAVY,
      },
      "Scope 2": { background: THEME.COLORS.LIGHT_BLUE, color: "#185FA5" },
      "Scope 3": {
        background: THEME.COLORS.GREEN_BG,
        color: THEME.COLORS.GREEN_TEXT,
      },
      S1: { background: THEME.COLORS.LIGHT_NAVY, color: THEME.COLORS.NAVY },
      S2: { background: THEME.COLORS.LIGHT_BLUE, color: "#185FA5" },
      S3: { background: THEME.COLORS.GREEN_BG, color: THEME.COLORS.GREEN_TEXT },
    };
    const s = scopeStyles[value] || { background: "#f0f0f0", color: "#555" };
    return (
      <span className={styles.badge} style={s}>
        {value}
      </span>
    );
  }

  const statusMap: Record<
    string,
    { bg: string; color: string; icon: string; label: string }
  > = {
    submitted: {
      bg: THEME.COLORS.SUCCESS_BG,
      color: THEME.COLORS.SUCCESS_TEXT,
      icon: "✓",
      label: "Submitted",
    },
    pending: {
      bg: THEME.COLORS.WARNING_BG,
      color: THEME.COLORS.WARNING_TEXT,
      icon: "○",
      label: "Pending",
    },
    overdue: {
      bg: THEME.COLORS.DANGER_BG,
      color: THEME.COLORS.DANGER_TEXT,
      icon: "!",
      label: "Overdue",
    },
  };
  const s = statusMap[value] || statusMap.pending;

  return (
    <span className={styles.badge} style={{ background: s.bg, color: s.color }}>
      <span className={styles.icon}>{s.icon}</span> {s.label}
    </span>
  );
};

export default Badge;
