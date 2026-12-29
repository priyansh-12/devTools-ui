import { memo } from "react";
import { LuTable2 } from "react-icons/lu";
import styles from "./erEditor.module.css";

const badgeOf = (column) => (column.pk ? "PK" : column.unique ? "UQ" : null);

// One table card on the canvas.
const TableNode = ({ data, selected }) => (
  <div className={`${styles.tableCard} ${selected ? styles.tableCardOn : ""}`}>
    <div className={styles.tableHead}>
      <LuTable2 aria-hidden="true" />
      <span className={styles.tableName}>{data.name || "unnamed"}</span>
      <span className={styles.tableCount}>{data.columns.length}</span>
    </div>
    <ul className={styles.columnList}>
      {data.columns.map((column) => {
        const badge = badgeOf(column);
        return (
          <li key={column.id} className={styles.columnRow}>
            <span className={`${styles.badge} ${badge ? styles[`badge${badge}`] : ""}`}>{badge}</span>
            <span className={styles.columnName}>{column.name || "—"}</span>
            <span className={styles.columnType}>{column.type}</span>
          </li>
        );
      })}
      {data.columns.length === 0 && <li className={styles.noColumns}>No columns</li>}
    </ul>
  </div>
);

export default memo(TableNode);
