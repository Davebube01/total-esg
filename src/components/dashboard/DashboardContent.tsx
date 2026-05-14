import React from "react";
import styles from "./DashboardContent.module.css";
import KpiCard from "./KpiCard";
import ScopeBar from "./ScopeBar";
import ProgressRing from "./ProgressRing";
import TrackerTable from "./TrackerTable";
import Badge from "../ui/Badge";
import { Entity } from "@/types";
import { THEME } from "@/constants/theme";

interface DashboardContentProps {
  entity: Entity;
}

const DashboardContent: React.FC<DashboardContentProps> = ({ entity }) => {
  const total = entity.s1 + entity.s2 + entity.s3;
  const pct = Math.round((entity.completed / entity.total) * 100);

  return (
    <div className={styles.container}>
      <div className={styles.pageHeader}>
        <div className={styles.breadcrumb}>
          <span className={styles.parent}>TGI Group /</span>
          <span className={styles.current}>{entity.name}</span>
        </div>
        <div className={styles.actions}>
          {["Carbon", "ESG", "Reports"].map((t, i) => (
            <button
              key={t}
              className={`${styles.actionBtn} ${i === 0 ? styles.actionActive : ""}`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.scrollArea}>
        <div className={styles.kpiGrid}>
          <KpiCard
            label="Total tCO₂e"
            value={`${(total / 1000).toFixed(1)}k`}
            sub="Baseline year — 2024"
            subColor={THEME.COLORS.AMBER_TEXT}
          />
          <KpiCard
            label="Scope 1 (direct)"
            value={entity.s1.toLocaleString()}
            sub={`${entity.s1pct}% of total`}
          />
          <KpiCard
            label="Scope 2 (energy)"
            value={entity.s2.toLocaleString()}
            sub={`${entity.s2pct}% of total`}
          />
          <KpiCard
            label="Scope 3 (value chain)"
            value={entity.s3.toLocaleString()}
            sub={`${entity.s3pct}% of total`}
            subColor={THEME.COLORS.GREEN_TEXT}
          />
        </div>

        <div className={styles.chartsGrid}>
          <div className={styles.card}>
            <div className={styles.cardTitle}>Scope breakdown (tCO₂e)</div>
            <ScopeBar
              label="Scope 1"
              pct={entity.s1pct}
              color={THEME.COLORS.NAVY}
              value={entity.s1}
              badgeBg={THEME.COLORS.LIGHT_NAVY}
              badgeColor={THEME.COLORS.NAVY}
            />
            <ScopeBar
              label="Scope 2"
              pct={entity.s2pct}
              color={THEME.COLORS.BLUE}
              value={entity.s2}
              badgeBg={THEME.COLORS.LIGHT_BLUE}
              badgeColor="#185FA5"
            />
            <ScopeBar
              label="Scope 3"
              pct={entity.s3pct}
              color="#9FE1CB"
              value={entity.s3}
              badgeBg={THEME.COLORS.GREEN_BG}
              badgeColor={THEME.COLORS.GREEN_TEXT}
            />
            <div className={styles.driverSection}>
              <div className={styles.driverLabel}>Primary emission driver</div>
              <div className={styles.driverValue}>{entity.driver}</div>
            </div>
          </div>

          <div className={styles.card}>
            <div className={styles.cardTitle}>Data submission progress</div>
            <div className={styles.progressContent}>
              <ProgressRing pct={pct} />
              <div className={styles.progressInfo}>
                <strong className={styles.progressCount}>
                  {entity.completed} / {entity.total}
                </strong>
                <br />
                data points submitted
                <br />
                <span className={styles.progressBaseline}>
                  30-day baseline window
                </span>
              </div>
            </div>
            <div className={styles.statusBadges}>
              <Badge type="status" value="submitted" />
              <span className={styles.count}>
                {entity.tracker.filter((r) => r.status === "submitted").length}
              </span>
              <Badge type="status" value="pending" />
              <span className={styles.count}>
                {entity.tracker.filter((r) => r.status === "pending").length}
              </span>
              <Badge type="status" value="overdue" />
              <span className={styles.count}>
                {entity.tracker.filter((r) => r.status === "overdue").length}
              </span>
            </div>
          </div>
        </div>

        <TrackerTable rows={entity.tracker} />
      </div>
    </div>
  );
};

export default DashboardContent;
