import { FaLink } from "react-icons/fa6";
import style from './RequestConfig.module.css';
import DummyTag from "../../components/DummyTag/DummyTag";

const NumberField = ({ id, label, value, onChange }) => (
  <div className={style.field}>
    <label className={style.lab} htmlFor={id}>{label}</label>
    <input
      id={id}
      className="input input-mono"
      inputMode="numeric"
      value={value}
      onChange={(e) => onChange(e.target.value.replace(/\D/g, ""))}
    />
  </div>
);

const RequestChecks = ({ form, update }) => {
  return (
    <div>
      <h3>Load &amp; checks</h3>

      <div className={style.pair}>
        <NumberField id="total" label="Total requests" value={form.totalRequest} onChange={(v) => update("totalRequest", v)} />
        <NumberField id="conc" label="Concurrency" value={form.concurrencyNumber} onChange={(v) => update("concurrencyNumber", v)} />
        <NumberField id="ex" label="Expected status" value={form.expectedStatus} onChange={(v) => update("expectedStatus", v)} />
        <NumberField id="to" label="Timeout (ms)" value={form.timeoutMs} onChange={(v) => update("timeoutMs", v)} />
      </div>

      <span className={style.lab}>
        Linked table <DummyTag api="ER tables (ER Editor isn't built yet)" />
      </span>
      <span className={style.link}>
        <FaLink />
        orders
      </span>
    </div>
  );
};

export default RequestChecks;
