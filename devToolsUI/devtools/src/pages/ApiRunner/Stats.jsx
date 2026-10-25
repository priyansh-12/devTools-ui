
const Stats = () =>{

    return (
<div className={styles.inputContainer}>
  <div className={styles.inputGroup}>
    <label className={styles.label}>Success</label>
    <input type="text" placeholder="Total Request" />
  </div>

  <div className={styles.inputGroup}>
    <label className={styles.label}>Fail</label>
    <input type="text" placeholder="Concurrency" />
  </div>
</div>

    );

}

export default Stats;