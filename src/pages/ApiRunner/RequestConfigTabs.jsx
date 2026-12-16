import { useState } from 'react';
import style from './RequestConfig.module.css';


const RequestConfigTabs = () =>{


  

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
          Headers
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

          <textarea id="bd" className={`input ${style.textarea}`} spellCheck={false} defaultValue={"{\n\n}"} />
        </div>
      )}

      {/* Headers Section */}
      {activeTab === "headers" && (
        <div id="p-headers" className={style.tabBody}>
          <div className={style.kv}>
            <input
              className="input"
              defaultValue="Content-Type"
            />
            <input
              className="input"
              defaultValue="application/json"
            />
          </div>

          <div className={style.kv}>
            <input className="input" placeholder="Key" />
            <input className="input" placeholder="Value" />
          </div>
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
            defaultValue="eyJhbGciOi••••••••"
          />
        </div>
      )}

 

    </div>

  
  );
}

export default RequestConfigTabs;