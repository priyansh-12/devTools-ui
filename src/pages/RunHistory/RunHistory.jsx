import { useContext, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa6";
import { FiClock, FiEdit2 } from "react-icons/fi";
import { AuthContext } from "../../store/AuthContext";
import { useToast } from "../../components/Toast/toastContext";
import { NETWORK_ERROR_MESSAGE } from "../../api/client";
import { fetchConfiguredApis } from "../../api/httpRequests";
import styles from "./runHistory.module.css";

// Run history of one saved API: /apirunner/:apiId/history
// TODO: load the runs once the backend has a run history endpoint (see API_CONTRACT.md).
const RunHistory = () => {
  const { apiId } = useParams();
  const { user } = useContext(AuthContext);
  const toast = useToast();
  const [api, setApi] = useState(null);

  // Header: which API this history belongs to.
  useEffect(() => {
    if (!user) return;
    let cancelled = false;
    fetchConfiguredApis(user.id)
      .then((list) => {
        if (cancelled) return;
        const saved = list.find((item) => String(item.id ?? item.Id) === apiId);
        if (saved) {
          setApi({
            name: saved.RequestName ?? saved.requestName ?? "Untitled API",
            method: (saved.httpType ?? "GET").toUpperCase(),
            endPoint: saved.endPoint ?? "",
          });
        }
      })
      .catch((error) => {
        if (cancelled) return;
        toast.error("Unable to load the API", error.fromBackend ? error.message : NETWORK_ERROR_MESSAGE);
      });
    return () => {
      cancelled = true;
    };
  }, [apiId, user, toast]);

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <Link to="/apirunner" className={styles.back}>
            <FaArrowLeft /> All APIs
          </Link>
          <h1 className={styles.title}>Run history</h1>
          {api ? (
            <p className={styles.subtitle}>
              {api.name}
              <span className={styles.method}>{api.method}</span>
              <span className={styles.endpoint}>{api.endPoint}</span>
            </p>
          ) : (
            <p className={styles.subtitle}>Every run of this API, newest first.</p>
          )}
        </div>
        <Link to={`/apirunner/${apiId}`} className={`btn btn-ghost ${styles.linkButton}`}>
          <FiEdit2 />
          Edit API
        </Link>
      </header>

      <div className={`card ${styles.empty}`}>
        <span className={styles.emptyIcon} aria-hidden="true">
          <FiClock />
        </span>
        <h2 className={styles.emptyTitle}>No runs to show yet</h2>
        <p className={styles.emptyText}>
          Each run of this API will be listed here with when it ran, how many requests passed, and how
          long it took.
        </p>
      </div>
    </div>
  );
};

export default RunHistory;
