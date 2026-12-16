import { FaLink } from "react-icons/fa6";
import style from './RequestConfig.module.css';

const RequestChecks = () => {
  return (
    <div>
      <h3>Checks</h3>

      <div className={style.field}>
        <label className={style.lab} htmlFor="ex">Expected status</label>
        <input id="ex" className="input input-mono" defaultValue="201" />
      </div>

      <div className={style.field}>
        <label className={style.lab} htmlFor="to">Timeout (ms)</label>
        <input id="to" className="input input-mono" defaultValue="5000" />
      </div>

      <span className={style.lab}>Linked table</span>
      <span className={style.link}>
        <FaLink />
        orders
      </span>
    </div>
  );
};

export default RequestChecks;
