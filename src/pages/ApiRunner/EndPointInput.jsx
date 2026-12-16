import { forwardRef, useImperativeHandle, useRef } from 'react';
import style from './EndPointInput.module.css';

const EndPointInput = forwardRef(({ isReadOnly }, ref) => {
  const methodRef = useRef(null);
  const urlRef = useRef(null);

  useImperativeHandle(ref, () => ({
    getValues: () => ({
      method: methodRef.current.value,
      url: urlRef.current.value,
    }),
  }));

  return (
    <div className={`card ${style.url}`}>
      <select
        ref={methodRef}
        aria-label="Method"
        disabled={isReadOnly}
        className={`${style.method} ${isReadOnly ? style.readOnly : ""}`}
      >
        <option>POST</option>
        <option>GET</option>
        <option>PUT</option>
        <option>PATCH</option>
        <option>DELETE</option>
      </select>
      <input
        ref={urlRef}
        type="text"
        id="url"
        defaultValue="https://api.shop.dev/orders"
        aria-label="Request URL"
        readOnly={isReadOnly}
        className={`${style.urlInput} ${isReadOnly ? style.readOnly : ""}`}
      />
    </div>
  );
});

export default EndPointInput;
