import { Link } from "react-router-dom";
import { FiDatabase, FiFolderPlus, FiZap } from "react-icons/fi";
import styles from "./dashboard.module.css";

const QuickActions = ({ onCreateProject }) => (
  <section className={styles.quick}>
    <h2 className={styles.quickTitle}>Quick actions</h2>
    <div className={styles.quickList}>
      <button type="button" className={styles.quickItem} onClick={onCreateProject}>
        <FiFolderPlus aria-hidden="true" /> New project
      </button>
      <Link to="/apirunner/new" className={styles.quickItem}>
        <FiZap aria-hidden="true" /> New API
      </Link>
      <Link to="/erdiagram" className={styles.quickItem}>
        <FiDatabase aria-hidden="true" /> Open ER Editor
      </Link>
    </div>
  </section>
);

export default QuickActions;
