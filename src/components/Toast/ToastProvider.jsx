import { useCallback, useMemo, useRef, useState } from "react";
import { FaCircleCheck, FaCircleExclamation, FaCircleInfo, FaXmark } from "react-icons/fa6";
import { ToastContext } from "./toastContext";
import styles from "./Toast.module.css";

const ICONS = {
  success: <FaCircleCheck />,
  error: <FaCircleExclamation />,
  info: <FaCircleInfo />,
};

// How long a snackbar stays on screen. Errors stay longer so they can be read.
const DURATION_MS = { success: 4000, info: 4000, error: 7000 };

const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);
  const nextId = useRef(1);

  const dismiss = useCallback((id) => {
    setToasts((current) => current.filter((t) => t.id !== id));
  }, []);

  const show = useCallback(
    (type, title, message) => {
      const id = nextId.current++;
      setToasts((current) => [...current, { id, type, title, message }].slice(-4));
      setTimeout(() => dismiss(id), DURATION_MS[type]);
    },
    [dismiss]
  );

  const toast = useMemo(
    () => ({
      success: (title, message) => show("success", title, message),
      error: (title, message) => show("error", title, message),
      info: (title, message) => show("info", title, message),
    }),
    [show]
  );

  return (
    <ToastContext.Provider value={toast}>
      {children}

      <div className={styles.viewport} aria-live="polite">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`${styles.toast} ${styles[t.type]}`}
            role={t.type === "error" ? "alert" : "status"}
          >
            <span className={styles.icon}>{ICONS[t.type]}</span>
            <div className={styles.text}>
              <p className={styles.title}>{t.title}</p>
              {t.message && <p className={styles.message}>{t.message}</p>}
            </div>
            <button
              type="button"
              className={styles.close}
              onClick={() => dismiss(t.id)}
              aria-label="Dismiss notification"
            >
              <FaXmark />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};

export default ToastProvider;
