import styles from './statContainer.module.css';
import { FaRegFolder } from "react-icons/fa6";
import { TbHeartRateMonitor } from "react-icons/tb";
import { MdStickyNote2 } from "react-icons/md";

// TODO: replace the placeholder numbers with real counts from the backend.
const stats = [
  { label: "Projects", value: 34, icon: <FaRegFolder />, tone: "violet" },
  { label: "API Runners", value: 34, icon: <TbHeartRateMonitor />, tone: "mint" },
  { label: "Notes", value: 34, icon: <MdStickyNote2 />, tone: "amber" },
];

const StatContainer = () => {
  return (
    <div className={styles.statsContainer}>
      {stats.map((stat) => (
        <div key={stat.label} className={`card ${styles.stat}`}>
          <div className={`${styles.iconDiv} ${styles[stat.tone]}`}>{stat.icon}</div>
          <div className={styles.textDiv}>
            <span className={styles.statValue}>{stat.value}</span>
            <span className={styles.statTitle}>{stat.label}</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatContainer;
