import style from './RequestConfig.module.css';

const RequestChecks = () =>{

    return (
<div>      <h3>Checks</h3>

      <label className={style.lab} htmlFor="ex">Expected status</label>
      <input
        id="ex"
        className={style.input}
        defaultValue="201"
        style={{ marginBottom: '12px' }}
      />

      <label className={style.lab} htmlFor="to">Timeout (ms)</label>
      <input
        id="to"
        className={style.input}
        defaultValue="5000"
        style={{ marginBottom: '12px' }}
      />

      <span className={style.lab}>Linked table</span>
      <span className={style.link}>
        <svg className={style.i} style={{ width: '14px', height: '14px' }}>
          <use href="#link"></use>
        </svg>
        orders
      </span>
</div>
    );
}
export default RequestChecks;