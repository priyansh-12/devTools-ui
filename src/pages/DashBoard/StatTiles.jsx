import { FiArrowUpRight } from "react-icons/fi";
import DummyTag from "../../components/DummyTag/DummyTag";
import { DUMMY_RUN_STATS } from "../../dummy/dashboardDummy";
import Sparkline from "./Sparkline";
import styles from "./dashboard.module.css";

const show = (value) => (value == null ? "–" : value);

// Projects, APIs and Running now are real (from the project and API lists).
// Runs this week is dummy until the backend sends run counts.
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

      <div className={`${styles.tile} ${styles.tileMint}`}>
        <span className={styles.tileLabel}>
          Runs this week <DummyTag api={DUMMY_RUN_STATS.api} />
        </span>
        <span className={styles.tileValue}>{DUMMY_RUN_STATS.thisWeek}</span>
        <span className={styles.tileTrend}>
          <span className={styles.trendUp}>
            <FiArrowUpRight aria-hidden="true" />
            <span className="sr-only">up</span>
            {DUMMY_RUN_STATS.changeVsLastWeek} vs last week
          </span>
          <Sparkline values={DUMMY_RUN_STATS.perDay} className={styles.spark} />
        </span>
      </div>
    </div>
  );
};

export default StatTiles;
