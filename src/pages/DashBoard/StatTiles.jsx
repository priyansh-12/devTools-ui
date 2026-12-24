import styles from "./dashboard.module.css";

const show = (value) => (value == null ? "–" : value);

// Projects, APIs and Running now, from the project and API lists.
const StatTiles = ({ projectCount, apiCount, runningCount }) => {
  return (
    <div className={styles.tiles}>
      <div className={`${styles.tile} ${styles.tileLime}`}>
        <span className={styles.tileLabel}>Projects</span>
        <span className={styles.tileValue}>{show(projectCount)}</span>
        <span className={styles.tileSub}>Your workspaces</span>
      </div>

      <div className={`${styles.tile} ${styles.tileBlue}`}>
        <span className={styles.tileLabel}>Configured APIs</span>
        <span className={styles.tileValue}>{show(apiCount)}</span>
        <span className={styles.tileSub}>Across all projects</span>
      </div>

      <div className={`${styles.tile} ${styles.tileAmber}`}>
        <span className={styles.tileLabel}>
          {runningCount > 0 && <span className={styles.liveDot} aria-hidden="true" />}
          Running now
        </span>
        <span className={styles.tileValue}>{show(runningCount)}</span>
        <span className={styles.tileSub}>{runningCount > 0 ? "Updates every 5 s" : "Nothing running"}</span>
      </div>

    </div>
  );
};

export default StatTiles;
