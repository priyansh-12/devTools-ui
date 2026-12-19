import style from './EndPointInput.module.css';

const METHODS = ["POST", "GET", "PUT", "PATCH", "DELETE"];

const EndPointInput = ({ form, update }) => {
  return (
    <div className={`card ${style.url}`}>
      <select
        aria-label="Method"
        className={style.method}
        value={form.httpType}
        onChange={(e) => update("httpType", e.target.value)}
      >
        {METHODS.map((method) => (
          <option key={method}>{method}</option>
        ))}
      </select>
      <input
        type="text"
        id="url"
        placeholder="https://api.shop.dev/orders"
        aria-label="Request URL"
        className={style.urlInput}
        value={form.endPoint}
        onChange={(e) => update("endPoint", e.target.value)}
      />
    </div>
  );
};

export default EndPointInput;
