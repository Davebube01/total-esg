import React, { useState } from "react";
import styles from "./FactorTable.module.css";
import Badge from "../ui/Badge";
import { Factor } from "@/types";
import { THEME } from "@/constants/theme";

interface FactorTableProps {
  factors: Factor[];
}

const FactorTable: React.FC<FactorTableProps> = ({ factors }) => {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [inputs, setInputs] = useState<Record<string, string>>({});

  const entityDotMap: Record<
    string,
    { bg: string; color: string; label: string }
  > = {
    W: { bg: THEME.COLORS.LIGHT_NAVY, color: THEME.COLORS.NAVY, label: "W" },
    WA: { bg: THEME.COLORS.LIGHT_BLUE, color: "#185FA5", label: "WA" },
    C: {
      bg: THEME.COLORS.GREEN_BG,
      color: THEME.COLORS.GREEN_TEXT,
      label: "C",
    },
    A: {
      bg: THEME.COLORS.AMBER_BG,
      color: THEME.COLORS.AMBER_TEXT,
      label: "All",
    },
  };

  const filters = [
    { key: "all", label: "All factors" },
    { key: "s1", label: "Scope 1" },
    { key: "s2", label: "Scope 2" },
    { key: "s3", label: "Scope 3" },
    { key: "wacot", label: "WACOT Rice" },
    { key: "wasil", label: "WASIL" },
    { key: "chi", label: "Chi Farms" },
  ];

  const visible = factors.filter((f) => {
    const matchTag = filter === "all" || f.tags.includes(filter);
    const matchSearch =
      !search || f.desc.toLowerCase().includes(search.toLowerCase());
    return matchTag && matchSearch;
  });

  const calcResult = (f: Factor, val: string) => {
    const v = parseFloat(val);
    if (!val || isNaN(v) || v <= 0) return null;
    const tco2e = v * f.mult;
    return tco2e >= 1
      ? `${tco2e.toFixed(3)} tCO₂e`
      : `${(tco2e * 1000).toFixed(2)} kg CO₂e`;
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.filterBar}>
        {filters.map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={`${styles.filterBtn} ${filter === f.key ? styles.filterActive : ""}`}
          >
            {f.label}
          </button>
        ))}
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search factors…"
          className={styles.searchInput}
        />
      </div>

      <div className={styles.banner}>
        <span className={styles.bannerIcon}>⊕</span>
        <span className={styles.bannerText}>
          <strong>Live calculator —</strong> enter a quantity in any row to see
          tCO₂e in real time. TGI staff never touch emission factors — the
          platform applies them automatically.
        </span>
      </div>

      <div className={styles.tableContainer}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th style={{ width: "28%" }}>Emission source</th>
              <th style={{ width: "9%" }}>Scope</th>
              <th style={{ width: "22%" }}>Factor</th>
              <th style={{ width: "17%" }}>Standard</th>
              <th style={{ width: "12%" }}>Applies to</th>
              <th style={{ width: "12%" }}>Live calculator</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((f) => {
              const result = calcResult(f, inputs[f.id]);
              return (
                <React.Fragment key={f.id}>
                  <tr className={result ? styles.noBottomBorder : ""}>
                    <td>{f.desc}</td>
                    <td>
                      <Badge type="scope" value={f.scope} />
                    </td>
                    <td className={styles.factorValue}>{f.factor}</td>
                    <td className={styles.stdText}>{f.std}</td>
                    <td>
                      <div className={styles.entities}>
                        {f.entities.map((e) => {
                          const d = entityDotMap[e] || entityDotMap.A;
                          return (
                            <span
                              key={e}
                              className={styles.entityDot}
                              style={{ background: d.bg, color: d.color }}
                            >
                              {d.label}
                            </span>
                          );
                        })}
                      </div>
                    </td>
                    <td>
                      <input
                        type="number"
                        min="0"
                        placeholder={f.unit}
                        value={inputs[f.id] || ""}
                        onChange={(ev) =>
                          setInputs((prev) => ({
                            ...prev,
                            [f.id]: ev.target.value,
                          }))
                        }
                        className={styles.calcInput}
                      />
                    </td>
                  </tr>
                  {result && (
                    <tr className={styles.resultRow}>
                      <td colSpan={5}>
                        Calculated:{" "}
                        <strong className={styles.resultValue}>{result}</strong>
                        <span className={styles.resultNote}>
                          · Applied automatically — no manual calculation
                          required
                        </span>
                      </td>
                      <td />
                    </tr>
                  )}
                </React.Fragment>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default FactorTable;
