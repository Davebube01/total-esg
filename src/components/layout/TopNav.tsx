import React from "react";
import styles from "./TopNav.module.css";
import { THEME } from "@/constants/theme";
import logo from "../../../public/tgi.png";
import Image from "next/image";

interface TopNavProps {
  currentScreen: string;
  setScreen: (screen: string) => void;
}

const TopNav: React.FC<TopNavProps> = ({ currentScreen, setScreen }) => {
  const screens = [
    { key: "dashboard", label: "Dashboard" },
    { key: "factors", label: "Emission factors" },
    { key: "gri305", label: "GRI 305 disclosure" },
  ];

  return (
    <header className={styles.header}>
      {/* <div className={styles.left}>
        <div className={styles.logoContainer}>
          <div className={styles.logo}>♻</div>
        </div>
        <div className={styles.brandInfo}>
          <span className={styles.brandName}>TOTALESG360™</span>
          <span className={styles.demoTag}>TGI Group demo</span>
        </div>
      </div> */}
      <div>
        <Image src={logo} alt="TotalESG360 Logo" width={120} height={40} style={{ objectFit: 'contain' }} />
      </div>
      
      <nav className={styles.nav}>
        {screens.map((s) => (
          <button
            key={s.key}
            onClick={() => setScreen(s.key)}
            className={`${styles.navButton} ${currentScreen === s.key ? styles.active : ""}`}
          >
            {s.label}
          </button>
        ))}
      </nav>
    </header>
  );
};

export default TopNav;
