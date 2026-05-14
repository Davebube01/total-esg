import React, { useState } from 'react';
import styles from './LoginPage.module.css';
import logo from "../../../public/TotalESG.png";
import Image from 'next/image';

interface LoginPageProps {
  onLogin: () => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    // Requested credentials: solomon@gmail.com / 12345678
    setTimeout(() => {
      if (email === "solomon.kongyamba@clicktgi.net" && password === "12345678") {
        onLogin();
      } else {
        setError("Invalid credentials. Hint: solomon.kongyamba@clicktgi.net / 12345678");
        setLoading(false);
      }
    }, 800);
  };

  return (
    <div className={styles.container}>
      {/* Left panel */}
      <div className={styles.leftPanel}>
        <Image
          src={logo} 
          alt="TotalESG360 Logo" 
          width={150} 
          height={50} 
          style={{ objectFit: 'contain', filter: 'brightness(.1) invert(1)' }} 
        />
        <div className={styles.leftContent}>
          <h2 className={styles.leftTitle}>Your ESG data.<br/>Investor-ready.</h2>
          <p className={styles.leftDesc}>Nigeria's first AI-powered ESG platform aligned to GRI, ISSB S1/S2, PIA 2021, NUPRC and FRCN standards — all in one place.</p>
          <div className={styles.featureList}>
            {[["📊","Multi-framework reporting — one data input"],["🔒","Audit-ready with full data provenance"],["🇳🇬","Nigerian regulatory standards built in"]].map(([i,t])=>(
              <div key={t} className={styles.featureItem}>
                <span className={styles.featureIcon}>{i}</span>{t}
              </div>
            ))}
          </div>
        </div>
        <div className={styles.footerInfo}>© 2026 TotalESG360 · contact@totalesg360.com</div>
      </div>

      {/* Right panel */}
      <div className={styles.rightPanel}>
        <form className={styles.loginCard} onSubmit={handleLogin}>
          <div className={styles.cardHeader}>
            <div className={styles.cardTitle}>Welcome back</div>
            <div className={styles.cardSub}>Sign in to your TOTALESG360™ workspace</div>
          </div>
          
          <div className={styles.demoBox}>
            <div className={styles.demoTitle}>Demo credentials</div>
            <div className={styles.demoText}>Email: solomon.kongyamba@clicktgi.net</div>
            <div className={styles.demoText}>Password: 12345678</div>
          </div>

          <div className={styles.inputGroup}>
            <label className={styles.label}>Email address</label>
            <input 
              type="email" 
              value={email} 
              onChange={e => setEmail(e.target.value)} 
              className={styles.input}
              placeholder="e.g. solomon@gmail.com"
              required
            />
          </div>
          
          <div className={styles.inputGroup}>
            <label className={styles.label}>Password</label>
            <input 
              type="password" 
              value={password} 
              onChange={e => setPassword(e.target.value)} 
              className={styles.input}
              placeholder="••••••••"
              required
            />
          </div>

          {error && <div className={styles.error}>{error}</div>}

          <button type="submit" className={styles.submitBtn} disabled={loading}>
            {loading ? "Signing in..." : "Sign in →"}
          </button>
          
          <div className={styles.forgotPw}>Forgot password? <span className={styles.resetLink}>Reset</span></div>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
