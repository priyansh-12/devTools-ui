import { Link } from "react-router-dom";
import { FiRotateCw } from "react-icons/fi";
import { useToast } from "../../components/Toast/toastContext";
import DummyTag from "../../components/DummyTag/DummyTag";
import { DUMMY_RECENT_RUNS } from "../../dummy/dashboardDummy";
import styles from "./dashboard.module.css";

// all passed = good, 95%+ = warn, lower = bad
const tone = (passed, total) => (passed === total ? "good" : passed / total >= 0.95 ? "warn" : "bad");

// Dummy until the backend sends recent runs.
const RecentRuns = () => {
  const toast = useToast();

  return (
    <section className={`card ${styles.section}`}>
      <div className={styles.sectionHeader}>
        <div className={styles.titleGroup}>
          <h2 className={styles.sectionTitle}>Recent runs</h2>
          <DummyTag api={DUMMY_RECENT_RUNS.api} />
        </div>
        <Link to="/apirunner" className={styles.headerLink}>All APIs</Link>
      </div>

      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>API</th>
              <th>Passed</th>
              <th>When</th>
              <th className={styles.alignRight}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {DUMMY_RECENT_RUNS.runs.map((run) => {
              const t = tone(run.passed, run.total);
              const percent = Math.round((run.passed / run.total) * 100);
              return (
                <tr key={run.id}>
                  <td>
                    <div className={styles.cellTitle}>{run.apiName}</div>
                    <div className={styles.cellSub}><span className={styles.methodText}>{run.method}</span></div>
                  </td>
                  <td>
                    <div className={styles.passRow}>
                      <span className={`${styles.passText} ${styles[t]}`}>
                        {run.passed} / {run.total} · {percent}%
                      </span>
                      <div className={styles.track}>
                        <div className={`${styles.fill} ${styles[t]}`} style={{ width: `${percent}%` }} />
                      </div>
                    </div>
                  </td>
                  <td className={styles.muted}>{run.when}</td>
                  <td className={styles.alignRight}>
                    <button
                      type="button"
                      className={styles.smallButton}
                      onClick={() => toast.info("Dummy data", "Run again works once recent runs come from the backend.")}
                    >
                      <FiRotateCw aria-hidden="true" /> Run again
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default RecentRuns;
