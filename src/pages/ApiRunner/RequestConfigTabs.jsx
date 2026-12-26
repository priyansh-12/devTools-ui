import { useState } from 'react';
import style from './RequestConfig.module.css';


const RequestConfigTabs = ({ form, update, setForm }) =>{
  const setHeader = (index, field, value) =>
    setForm((current) => ({
      ...current,
      headers: current.headers.map((row, i) => (i === index ? { ...row, [field]: value } : row)),
    }));
  const addHeader = () =>
    setForm((current) => ({ ...current, headers: [...current.headers, { key: "", value: "" }] }));



  

  const [activeTab, setActiveTab] = useState("body");

  return (

<div className={style.tabsRoot}>
      {/* Tabs */}
      <div className={style.tabs}>
        <button
          className={activeTab === "body" ? style.on : ""}
          onClick={() => setActiveTab("body")}
        >
          Body
        </button>

        <button
          className={activeTab === "headers" ? style.on : ""}
          onClick={() => setActiveTab("headers")}
        >
          Request headers
        </button>

        <button
          className={activeTab === "auth" ? style.on : ""}
          onClick={() => setActiveTab("auth")}
        >
          Auth
        </button>
      </div>

      {/* Body Section */}
      {activeTab === "body" && (
        <div id="p-body" className={style.tabBody}>
          <label className={style.lab} htmlFor="bd">
            JSON body. Use table.column to pull data from your ER tables.
          </label>

          <textarea id="bd" className={`input ${style.textarea}`} spellCheck={false} value={form.payload} onChange={(e) => update("payload", e.target.value)} />
        </div>
      )}

      {/* Headers Section */}
      {activeTab === "headers" && (
        <div id="p-headers" className={style.tabBody}>
          {form.headers.map((row, index) => (
            <div className={style.kv} key={index}>
              <input
                className="input"
                placeholder="Key"
                aria-label={`Header ${index + 1} name`}
                value={row.key}
                onChange={(e) => setHeader(index, "key", e.target.value)}
              />
              <input
                className="input"
                placeholder="Value"
                aria-label={`Header ${index + 1} value`}
                value={row.value}
                onChange={(e) => setHeader(index, "value", e.target.value)}
              />
            </div>
          ))}
          <button type="button" className={style.addRow} onClick={addHeader}>+ Add header</button>
        </div>
      )}

      {/* Auth Section */}
      {activeTab === "auth" && (
        <div id="p-auth" className={style.tabBody}>
          <label className={style.lab} htmlFor="au">
            Type
          </label>

          <select
            id="au"
            className="input"
            value={form.authType}
            onChange={(e) => update("authType", e.target.value)}
            style={{ marginBottom: "14px" }}
          >
            <option>Bearer token</option>
            <option>API key</option>
            <option>None</option>
          </select>

          <label className={style.lab} htmlFor="tk">
            Token
          </label>

          <input
            id="tk"
            className="input input-mono"
            placeholder={form.authType === "None" ? "No token needed" : "eyJhbGciOi…"}
            disabled={form.authType === "None"}
            value={form.token}
            onChange={(e) => update("token", e.target.value)}
          />
        </div>
      )}

 

    </div>

  
  );
}

export default RequestConfigTabs;