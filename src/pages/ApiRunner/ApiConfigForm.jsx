import RequestChecks from './RequestChecks';
import RequestConfigTabs from './RequestConfigTabs';
import pageStyles from './ApiRunner.module.css';
import styles from './RequestConfig.module.css';

const ApiConfigForm = () => {
  return (
    <div className={pageStyles.grid}>
      <div className={`card ${styles.panel}`}>
        <RequestConfigTabs />
      </div>

      <div className={`card ${styles.panel}`}>
        <RequestChecks />
      </div>
    </div>
  );
};

export default ApiConfigForm;
