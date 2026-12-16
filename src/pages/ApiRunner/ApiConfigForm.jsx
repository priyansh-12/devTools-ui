import style from './ApiConfigForm.module.css';
import RequestChecks from './RequestChecks';
import RequestConfigTabs from './RequestConfigTabs';
import styles from './RequestConfig.module.css';

const ApiConfigForm = () =>{

        return (
<div id="v-cfg" className={style.col}>

    <div className={`${styles.panel} ${styles.box}`}>
          <RequestConfigTabs/>
          </div>

          <div className={`${styles.panel} ${styles.box}`}>
          <RequestChecks/>
          </div>
</div>

        );
}
export default ApiConfigForm;