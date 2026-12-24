import style from './RequestConfig.module.css';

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
      <h3>Load</h3>

      <div className={style.pair}>
        <NumberField id="total" label="Total requests" value={form.totalRequest} onChange={(v) => update("totalRequest", v)} />
        <NumberField id="conc" label="Concurrency" value={form.concurrencyNumber} onChange={(v) => update("concurrencyNumber", v)} />
      </div>
    </div>
  );
};

export default RequestChecks;
