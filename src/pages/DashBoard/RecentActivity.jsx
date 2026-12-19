import DummyTag from "../../components/DummyTag/DummyTag";
import { DUMMY_ACTIVITY } from "../../dummy/dashboardDummy";
import styles from "./dashboard.module.css";

// Dummy until the backend has an activity log.
const RecentActivity = () => (
  <section className={`card ${styles.sideCard}`}>
    <div className={styles.sideHeader}>
      <h2 className={styles.sectionTitle}>Recent activity</h2>
      <DummyTag api={DUMMY_ACTIVITY.api} />
    </div>
    <ul className={styles.activity}>
      {DUMMY_ACTIVITY.items.map((item) => (
        <li key={item.id}>
          <span className={styles.avatar} aria-hidden="true">{item.who.slice(0, 1)}</span>
          <div>
            <p className={styles.activityText}>
              <strong>{item.who}</strong> {item.what} <strong>{item.target}</strong>
              <span className={styles.muted}> · {item.detail}</span>
            </p>
            <p className={styles.activityWhen}>{item.when}</p>
          </div>
        </li>
      ))}
    </ul>
  </section>
);

export default RecentActivity;
