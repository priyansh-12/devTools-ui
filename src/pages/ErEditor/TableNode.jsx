import { memo, useContext } from "react";
import { Handle, Position } from "@xyflow/react";
import { LuTable2 } from "react-icons/lu";
import { RelationsContext } from "./relationsContext";
import { handleId } from "./tableModel";
import styles from "./erEditor.module.css";

const badgeOf = (column, isForeignKey) =>
  column.pk ? "PK" : isForeignKey ? "FK" : column.unique ? "UQ" : null;

// One table card on the canvas. Each column row has a dot on both sides:
// drag from one dot to a column of another table to link them.
const TableNode = ({ id, data, selected }) => {
  const relations = useContext(RelationsContext);
  const foreignKeys = new Set(relations.filter((r) => r.fromTable === id).map((r) => r.fromColumn));

  return (
    <div className={`${styles.tableCard} ${selected ? styles.tableCardOn : ""}`}>
      <div className={styles.tableHead}>
        <LuTable2 aria-hidden="true" />
        <span className={styles.tableName}>{data.name || "unnamed"}</span>
        <span className={styles.tableCount}>{data.columns.length}</span>
      </div>
      <ul className={styles.columnList}>
        {data.columns.map((column) => {
          const badge = badgeOf(column, foreignKeys.has(column.id));
          return (
            <li key={column.id} className={styles.columnRow}>
              <Handle type="source" position={Position.Left} id={handleId(column.id, "l")} className={styles.handle} />
              <span className={`${styles.badge} ${badge ? styles[`badge${badge}`] : ""}`}>{badge}</span>
              <span className={styles.columnName}>{column.name || "—"}</span>
              <span className={styles.columnType}>{column.type}</span>
              <Handle type="source" position={Position.Right} id={handleId(column.id, "r")} className={styles.handle} />
            </li>
          );
        })}
        {data.columns.length === 0 && <li className={styles.noColumns}>No columns</li>}
      </ul>
    </div>
  );
};

export default memo(TableNode);
