import styles from "./apiList.module.css";

// all passed = mint, at least 95% = amber, anything lower = red
const toneFor = (passed, total) => {
  if (passed === total) return "good";
  if (passed / total >= 0.95) return "warn";
  return "bad";
};

const LastRun = ({ passed, total, when }) => {
  if (total == null) {
    return (
      <div className={styles.run}>
        <div className={styles.runTop}>
          <span className={styles.never}>Never run</span>
        </div>
        <div className={styles.track} />
      </div>
    );
  }

  const tone = toneFor(passed, total);
  const percent = Math.round((passed / total) * 100);

  return (
    <div className={styles.run}>
      <div className={styles.runTop}>
        <span className={`${styles.runText} ${styles[tone]}`}>
          {passed} / {total} passed
        </span>
        <span className={styles.when}>{when}</span>
      </div>
      <div
        className={styles.track}
        role="progressbar"
        aria-label={`${passed} of ${total} requests passed`}
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div className={`${styles.fill} ${styles[tone]}`} style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
};

export default LastRun;
