"use client";

import React, { useState } from "react";
import styles from "./dashboard.module.css";
import Sidebar from "@/components/layout/Sidebar";
import TopNav from "@/components/layout/TopNav";
import DashboardContent from "@/components/dashboard/DashboardContent";
import FactorTable from "@/components/factors/FactorTable";
import GRI305Report from "@/components/reports/GRI305Report";
import { useRouter } from "next/navigation";
import {
  ENTITIES,
  FACTORS,
  GRI_SECTIONS,
  INTENSITY_METRICS,
} from "@/constants/data";

export default function Dashboard() {
  const [screen, setScreen] = useState("dashboard");
  const [entityKey, setEntityKey] = useState("wacot");
  const router = useRouter();

  const currentEntity = ENTITIES[entityKey];

  return (
    <main className={styles.main}>
      <TopNav currentScreen={screen} setScreen={setScreen} />

      <div className={styles.layout}>
        <Sidebar
          entityKey={entityKey}
          setEntityKey={setEntityKey}
          currentScreen={screen}
          onLogout={() => router.push("/")}
        />

        <div className={styles.content}>
          {screen === "dashboard" && (
            <DashboardContent entity={currentEntity} />
          )}
          {screen === "factors" && <FactorTable factors={FACTORS} />}
          {screen === "gri305" && (
            <GRI305Report
              sections={GRI_SECTIONS}
              intensityMetrics={INTENSITY_METRICS}
            />
          )}
        </div>
      </div>
    </main>
  );
}
