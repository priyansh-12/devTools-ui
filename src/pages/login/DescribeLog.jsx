import DevDeck from "./DevDeck";
import styles from "./login.module.css";

const DescribeLog = () => {
  return (
    <div className={styles.describeDiv}>
      <DevDeck />
      <h1 className={styles.describeTitle}>Design your database. Test your APIs.</h1>
      <p className={styles.describeSubtitle}>
        ER diagrams, bulk API runs, and notes in one canvas.
      </p>
      <span className={styles.describeFooter}>Free for solo developers</span>
    </div>
  );
};

export default DescribeLog;
