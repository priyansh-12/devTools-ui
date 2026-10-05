import DevDeck from "./DevDeck";
import styles from "./login.module.css";

const DescribeLog = () => {

return (
  <div className={styles.describeDiv}>
    <DevDeck />
    <h1 className={styles.describeTitle}>Design your database. Test Your APIs</h1>
    <h4 className={styles.describeSubtitle}>ER diagrams, bulk API runs, and notes in one canvas.</h4>
    <h3 className={styles.describeFooter}>Free for solo developers</h3>
  </div>
);

}

export default DescribeLog;