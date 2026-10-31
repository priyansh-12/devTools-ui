import { useState } from 'react';
import style from './RequestConfig.module.css';


const RequestConfigTabs = () =>{


  

  const [activeTab, setActiveTab] = useState("body");

  return (

<div className={style.testing}> 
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
        <div id="p-body">
          <label className={style.lab} htmlFor="bd">
            JSON body. Use table.column to pull data from your ER tables.
          </label>

          <textarea id="bd" spellCheck={false}>
            {`{

}`}
          </textarea>
        </div>
      )}

      {/* Headers Section */}
      {activeTab === "headers" && (
        <div id="p-headers">
          <div className={style.kv}>
            <input
              className={style.input}
              defaultValue="Content-Type"
            />
            <input
              className={style.input}
              defaultValue="application/json"
            />
          </div>

          <div className={style.kv}>
            <input className={style.input} placeholder="Key" />
            <input className={style.input} placeholder="Value" />
          </div>
        </div>
      )}

      {/* Auth Section */}
      {activeTab === "auth" && (
        <div id="p-auth">
          <label className={style.lab} htmlFor="au">
            Type
          </label>

          <select
            id="au"
            className={style.input}
            style={{ marginBottom: "10px" }}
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
            className={style.input}
            defaultValue="eyJhbGciOi••••••••"
          />
        </div>
      )}

 

    </div>

  
  );
}

export default RequestConfigTabs;