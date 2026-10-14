import styles from './dashBoard.module.css';
const StatContainer = () => {


     return (
        
         <div className={styles.statsContainer} >

                <div className={styles.projectCounts}>
                     <h2 className={styles.statValue}>34</h2>
                    <h4 className={styles.statTitle}>Projects </h4>
                </div>
                <div className={styles.apiRunners}>
                    <h2 className={styles.statValue}>34</h2>
                    <h4 className={styles.statTitle}>Api Runners </h4>
                </div>
                  <div className={styles.notes}>

                     <h2 className={styles.statValue}>34</h2>
                    <h4 className={styles.statTitle}>Notes </h4>
                </div>

            </div>
    );
        
}

export default StatContainer;