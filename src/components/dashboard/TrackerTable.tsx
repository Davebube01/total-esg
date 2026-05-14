import React from "react";
import styles from "./TrackerTable.module.css";
import Badge from "../ui/Badge";
import { TrackerRow } from "@/types";

interface TrackerTableProps {
  rows: TrackerRow[];
}

const TrackerTable: React.FC<TrackerTableProps> = ({ rows }) => {
  return (
    <div className={styles.tableWrapper}>
      <div className={styles.title}>M&E data submission tracker</div>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Category</th>
            <th>Data point</th>
            <th>Unit</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              <td>
                <Badge type="scope" value={row.cat} />
              </td>
              <td className={styles.primaryText}>{row.point}</td>
              <td className={styles.unitText}>{row.unit}</td>
              <td>
                <Badge type="status" value={row.status} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TrackerTable;
