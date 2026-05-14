import React from "react";
import styles from "./Sidebar.module.css";
import { THEME } from "@/constants/theme";
import { ENTITY_LIST } from "@/constants/data";
import logo from "../../../public/TotalESG.png";
import Image from "next/image";

interface SidebarProps {
  entityKey: string;
  setEntityKey: (key: string) => void;
  currentScreen: string;
  onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  entityKey,
  setEntityKey,
  currentScreen,
  onLogout,
}) => {
  const menuItems = [
    { icon: "⊞", label: "Dashboard", key: "dashboard" },
    { icon: "⬡", label: "Emissions", key: "emissions" },
    { icon: "↑", label: "Data Entry", key: "data-entry" },
    { icon: "☰", label: "Reports", key: "reports" },
  ];

  return (
    <aside className={styles.sidebar}>
      {/* <div className={styles.header}>
        <div className={styles.brand}>
          <div className={styles.logo}>♻</div>
          <span className={styles.brandName}>TOTALESG360™</span>
        </div>
        <div className={styles.tagline}>TGI Group · ESG Platform</div>
      </div> */}

      <div className={styles.logoWrapper}>
        <Image 
          src={logo} 
          alt="TotalESG360 Logo" 
          width={150} 
          height={50} 
          style={{ objectFit: 'contain', filter: 'brightness(.1) invert(1)' }} 
        />
      </div>

      <nav className={styles.nav}>
        {menuItems.map(({ icon, label, key }) => {
          const active = currentScreen === "dashboard" && key === "dashboard"; // Simplified for demo
          return (
            <div
              key={label}
              className={`${styles.navItem} ${active ? styles.active : ""}`}
            >
              <span className={styles.icon}>{icon}</span> {label}
            </div>
          );
        })}
      </nav>

      <div className={styles.entitiesSection}>
        <div className={styles.sectionTitle}>Entities</div>
        {ENTITY_LIST.map(({ key, label, sub }) => (
          <div
            key={key}
            onClick={() => setEntityKey(key)}
            className={`${styles.entityItem} ${entityKey === key ? styles.entityActive : ""}`}
          >
            <div className={styles.entityLabel}>{label}</div>
            <div className={styles.entitySub}>{sub}</div>
          </div>
        ))}
      </div>

      <div className={styles.logoutSection}>
        <button onClick={onLogout} className={styles.logoutBtn}>
          Sign out
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
