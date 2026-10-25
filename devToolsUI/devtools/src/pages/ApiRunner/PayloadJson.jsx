import { useState } from 'react';
import styles from './payloadJson.module.css';

const PayloadJson= () =>{

    const [jsonBody, setJsonBody] = useState("{}");
const [error, setError] = useState("");

const handleJsonChange = (e) => {
  const value = e.target.value;
  setJsonBody(value);

  try {
    JSON.parse(value);
    setError("");
  } catch {
    setError("Invalid JSON format");
  }
};

    return(

      <div className={styles.jsonContainer}>
        <label className={styles.label}>Request Body (JSON)</label>
     <textarea
         className={styles.jsonInput}
         value={jsonBody}
         onChange={handleJsonChange}
         placeholder='{"key": "value"}'
          rows={8}
      />

{error && <p className={styles.error}>{error}</p>}
</div>
    );
}

export default PayloadJson;