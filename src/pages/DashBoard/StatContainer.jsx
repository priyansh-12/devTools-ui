import styles from './statContainer.module.css';
import { FaRegFolder } from "react-icons/fa6";
import { TbHeartRateMonitor } from "react-icons/tb";
import { MdStickyNote2 } from "react-icons/md";


const StatContainer = () => {


     return (
        
         <div className={styles.statsContainer} >

                <div className={styles.projectCounts}>
                    <div className={styles.iconDiv}><FaRegFolder /></div>
                    <div className={styles.textDiv}>
                           <b>   <h2 className={styles.statValue}>34</h2> </b>
                    <h4 className={styles.statTitle}> Projects </h4>
                    </div>
                </div>
                <div className={styles.apiRunners}>

                    <div className={styles.iconDiv}><TbHeartRateMonitor /></div>
                    <div className={styles.textDiv}>
                                            <h2 className={styles.statValue}>34</h2>
                    <h4 className={styles.statTitle}>Api Runners </h4>
                    </div>
                </div>
                  <div className={styles.notes}>
                    <div className={styles.iconDiv}><MdStickyNote2 /></div>
                    <div className={styles.textDiv}>
                         <h2 className={styles.statValue}>34</h2>
                    <h4 className={styles.statTitle}>Notes </h4>
                    </div>
                </div>

            </div>
    );
        
}

export default StatContainer;