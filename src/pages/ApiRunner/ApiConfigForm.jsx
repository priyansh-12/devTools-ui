import RequestChecks from './RequestChecks';
import RequestConfigTabs from './RequestConfigTabs';
import pageStyles from './ApiRunner.module.css';
import styles from './RequestConfig.module.css';

const ApiConfigForm = ({ form, update, setForm }) => {
  return (
    <div className={pageStyles.grid}>
      <div className={`card ${styles.panel}`}>
        <RequestConfigTabs form={form} update={update} setForm={setForm} />
      </div>

      <div className={`card ${styles.panel}`}>
        <RequestChecks form={form} update={update} />
      </div>
    </div>
  );
};

export default ApiConfigForm;
