import styles from './runApiDiv.module.css';
import { GiPlayButton } from "react-icons/gi";


const RunApiDiv = () =>{

    return (
        <div className={styles.outerDiv}>
            <div className={styles.txtdiv}>
                            <h2 className={styles.runApiTxt} >Run APIs</h2>
            </div>

            <div className="button-container">
               
            <button className="btn" id="run"><svg class="i"><use href="#play"></use></svg>Run bulk</button>
            </div>

        </div>
    );
}

export default RunApiDiv;