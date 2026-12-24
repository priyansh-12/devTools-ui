import DevDeck from "./DevDeck";
import styles from "./login.module.css";

const DescribeLog = () => {
  return (
    <div className={styles.describeDiv}>
      <DevDeck />
      <h1 className={styles.describeTitle}>
        Design your database.
        <br />
        Test your APIs.
      </h1>
      <p className={styles.describeSubtitle}>
        ER diagrams and bulk API runs in one place, wired to the same tables.
      </p>
      <span className={styles.describeFooter}>Free for solo developers</span>
    </div>
  );
};

export default DescribeLog;
