import ApiConfigForm from './ApiConfigForm';
import ApiConfigFormHeader from './ApiConfigFormHeader';
import EndPointInput from './EndPointInput';
import styles from './ApiRunner.module.css';
import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowLeft } from 'react-icons/fa6';

const ApiRunner = () => {
  const [activeTab, setActiveTab] = useState(2);
  const isReadOnly = activeTab === 1;
  const requestRef = useRef(null);

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <Link to="/apirunner" className={styles.back}>
            <FaArrowLeft /> All APIs
          </Link>
          <h1 className={styles.title}>API Runner</h1>
          <p className={styles.subtitle}>Configure a request, then fire it in bulk.</p>
        </div>
        <ApiConfigFormHeader setActiveTab={setActiveTab} activeTab={activeTab} />
      </header>

      <div className={styles.col}>
        <EndPointInput isReadOnly={isReadOnly} ref={requestRef} />
        <ApiConfigForm />
      </div>
    </div>
  );
};

export default ApiRunner;
