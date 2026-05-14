import React from "react";
import styles from "./LandingPage.module.css";
import logo from "../../../public/TotalESG.png";
import Image from "next/image";

interface LandingPageProps {
  onGoToLogin: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onGoToLogin }) => {
  const features = [
    {
      icon: "🌍",
      title: "Environmental Module",
      desc: "GHG Scopes 1–3, water, waste, biodiversity, spill tracking — IPCC AR6 emission factors pre-loaded",
    },
    {
      icon: "👥",
      title: "Social Module",
      desc: "Workforce, HSSE, DEI, training, community development, human rights — GRI 401–413 aligned",
    },
    {
      icon: "🏛",
      title: "Governance Module",
      desc: "Board structure, anti-corruption, executive pay, compliance register — FRCN/GRI 2 compliant",
    },
    {
      icon: "📊",
      title: "Multi-Framework Reporting",
      desc: "Auto-generate GRI, ISSB S1/S2, TCFD, PIA 2021, NUPRC reports from one data input",
    },
    {
      icon: "⚡",
      title: "Real-Time Dashboard",
      desc: "Live KPIs, data gap alerts, submission tracker and performance benchmarking",
    },
    {
      icon: "🔒",
      title: "Audit Trail",
      desc: "Every data point timestamped with submitter ID, factor applied and verification status",
    },
  ];

  const frameworks = [
    "GRI Standards 2021",
    "ISSB S1 / S2",
    "TCFD",
    "GHG Protocol",
    "PIA 2021",
    "NUPRC HSSE",
    "FRCN Code",
    "Nigerian Content Act",
    "NESREA",
    "IFC PS4 & PS5",
    "UN Global Compact",
    "API RP 754",
  ];

  return (
    <div className={styles.container}>
      {/* Nav */}
      <nav className={styles.nav}>
        <div className={styles.logoSection}>
          <Image
            src={logo}
            alt="TotalESG360 Logo"
            width={130}
            height={25}
            // style={{ objectFit: 'contain', filter: 'brightness(.1) invert(1)' }}
          />
        </div>
        <div className={styles.navLinks}>
          {["Platform", "Frameworks", "Sectors", "Pricing"].map((l) => (
            <span key={l} className={styles.navLink}>
              {l}
            </span>
          ))}
        </div>
        <div className={styles.authButtons}>
          <button className={styles.btn} onClick={onGoToLogin}>
            Sign in
          </button>
          <button
            className={`${styles.btn} ${styles.btnPrimary}`}
            onClick={onGoToLogin}
          >
            Request demo
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroBadge}>
          Nigeria's leading ESG data management platform
        </div>
        <h1 className={styles.heroTitle}>
          Investor-grade ESG reporting.
          <br />
          <span className={styles.accent}>Built for Nigeria.</span>
        </h1>
        <p className={styles.heroDesc}>
          TOTALESG360™ turns your environmental, social and governance data into
          audit-ready disclosures aligned to GRI, ISSB, TCFD, PIA 2021 and NUPRC
          — automatically.
        </p>
        <div className={styles.heroCta}>
          <button className={styles.ctaPrimary} onClick={onGoToLogin}>
            Start free demo →
          </button>
          <button className={styles.ctaSecondary}>Watch 3-min overview</button>
        </div>
        {/* Stats */}
        <div className={styles.stats}>
          {[
            ["12+", "Reporting frameworks"],
            ["3", "ESG modules"],
            ["100%", "Nigerian regulatory coverage"],
            ["<30 days", "To first report"],
          ].map(([v, l]) => (
            <div key={l} className={styles.statItem}>
              <div className={styles.statVal}>{v}</div>
              <div className={styles.statLabel}>{l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className={styles.featuresSection}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>
            Everything ESG, in one platform
          </h2>
          <p className={styles.sectionSub}>
            Three modules. One source of truth. Multiple framework outputs.
          </p>
        </div>
        <div className={styles.featuresGrid}>
          {features.map((f) => (
            <div key={f.title} className={styles.featureCard}>
              <div className={styles.featureIcon}>{f.icon}</div>
              <div className={styles.featureTitle}>{f.title}</div>
              <div className={styles.featureDesc}>{f.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Frameworks */}
      <section className={styles.frameworksSection}>
        <div className={styles.frameworksLabel}>
          Pre-configured for these frameworks
        </div>
        <div className={styles.frameworksList}>
          {frameworks.map((f) => (
            <span key={f} className={styles.frameworkBadge}>
              {f}
            </span>
          ))}
        </div>
      </section>

      {/* CTA */}
      <footer className={styles.footer}>
        <h2 className={styles.footerTitle}>Ready to see it with your data?</h2>
        <p className={styles.footerContact}>
          Mortin Consult Ltd · Bassam Plaza, CBD Abuja · contact@totalesg360.com
          · +234 818 186 7400
        </p>
        <button className={styles.ctaPrimary} onClick={onGoToLogin}>
          Enter platform demo →
        </button>
      </footer>
    </div>
  );
};

export default LandingPage;
