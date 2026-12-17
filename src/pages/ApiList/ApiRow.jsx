import { FiEdit2 } from "react-icons/fi";
import { FaPlay } from "react-icons/fa6";
import styles from "./apiList.module.css";

const ApiRow = ({ api, selected, onToggle, onEdit, onRun }) => {
  return (
    <tr className={selected ? styles.selectedRow : undefined}>
      <td className={styles.checkCell}>
        <input
          type="checkbox"
          className={styles.check}
          checked={selected}
          onChange={() => onToggle(api.id)}
          aria-label={`Select ${api.name}`}
        />
      </td>
      <td>
        <div className={styles.apiName}>{api.name}</div>
        <div className={styles.endpoint}>
          <span className={`${styles.method} ${styles[api.method.toLowerCase()] ?? ""}`}>{api.method}</span>
          <span className={styles.path} title={api.endPoint}>{api.endPoint}</span>
        </div>
      </td>
      <td className={styles.project}>{api.project}</td>
      <td className={styles.load}>
        {api.totalRequest ?? "—"} requests
        <span className={styles.loadSub}>{api.concurrencyNumber ?? "—"} at a time</span>
      </td>
      <td>
        <div className={styles.actions}>
          <button type="button" className={styles.iconButton} onClick={() => onEdit(api)} aria-label={`Edit ${api.name}`}>
            <FiEdit2 />
          </button>
          <button type="button" className={styles.runButton} onClick={() => onRun([api])}>
            <FaPlay className={styles.playIcon} />
            Run
          </button>
        </div>
      </td>
    </tr>
  );
};

export default ApiRow;
