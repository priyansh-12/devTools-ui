import { useCallback, useContext, useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa6";
import { FiClock, FiRefreshCw } from "react-icons/fi";
import { AuthContext } from "../../store/AuthContext";
import { useToast } from "../../components/Toast/toastContext";
import { NETWORK_ERROR_MESSAGE } from "../../api/client";
import { fetchConfiguredApis, fetchExecutions } from "../../api/httpRequests";
import { columnsFor, formatValue, isStatusKey, labelFor, newestFirst, serialFor, statusTone } from "./executionColumns";
import HitsDialog from "./HitsDialog";
import styles from "./runHistory.module.css";

// While a run is in progress, the list re-checks the backend this often.
const POLL_MS = 5000;

const errorText = (error) => (error.fromBackend ? error.message : NETWORK_ERROR_MESSAGE);

// Run history of one saved API: /apirunner/:apiId/history
// Runs come from GET /execution-masters/get-executions?requestId={apiId}.
const RunHistory = () => {
  const { apiId } = useParams();
  const { user } = useContext(AuthContext);
  const toast = useToast();
  const [api, setApi] = useState(null);
  const [runs, setRuns] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | ready | error
  const [openRun, setOpenRun] = useState(null); // the run whose hits are shown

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
        if (!cancelled) toast.error("Unable to load the API", errorText(error));
      });
    return () => {
      cancelled = true;
    };
  }, [apiId, user, toast]);

  // quiet: re-fetch without the loading state and without error snackbars (polling).
  const loadRuns = useCallback(
    async ({ quiet = false } = {}) => {
      try {
        const list = await fetchExecutions(apiId);
        setRuns(newestFirst(list));
        setStatus("ready");
      } catch (error) {
        console.error("Unable to load the run history:", error);
        if (!quiet) {
          toast.error("Unable to load the run history", errorText(error));
          setStatus("error");
        }
      }
    },
    [apiId, toast]
  );

  // First load (and again when the API in the URL changes).
  useEffect(() => {
    let cancelled = false;
    fetchExecutions(apiId)
      .then((list) => {
        if (cancelled) return;
        setRuns(newestFirst(list));
        setStatus("ready");
      })
      .catch((error) => {
        if (cancelled) return;
        console.error("Unable to load the run history:", error);
        toast.error("Unable to load the run history", errorText(error));
        setStatus("error");
      });
    return () => {
      cancelled = true;
    };
  }, [apiId, toast]);

  const columns = useMemo(() => columnsFor(runs), [runs]);
  const statusKey = columns.find(isStatusKey);
  const anyRunning = statusKey ? runs.some((run) => statusTone(run[statusKey]) === "running") : false;

  // Keep in-progress runs current.
  useEffect(() => {
    if (!anyRunning) return;
    const timer = setInterval(() => loadRuns({ quiet: true }), POLL_MS);
    return () => clearInterval(timer);
  }, [anyRunning, loadRuns]);

  const closeHits = useCallback(() => setOpenRun(null), []);

  const retry = () => {
    setStatus("loading");
    loadRuns();
  };

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <Link to="/apirunner" className={styles.back}>
            <FaArrowLeft /> All APIs
          </Link>
          <h1 className={styles.title}>Run history</h1>
          {api ? (
            <div className={styles.apiMeta}>
              <span className={styles.apiName}>{api.name}</span>
              <span className={styles.request} title={api.endPoint}>
                <span className={`${styles.method} ${styles[api.method.toLowerCase()] ?? ""}`}>{api.method}</span>
                <span className={styles.endpoint}>{api.endPoint}</span>
              </span>
            </div>
          ) : (
            <p className={styles.subtitle}>Every run of this API, newest first.</p>
          )}
        </div>
        <button type="button" className="btn btn-primary" onClick={retry} disabled={status === "loading"}>
          <FiRefreshCw className={status === "loading" ? styles.spinning : undefined} />
          {status === "loading" ? "Refreshing…" : "Refresh"}
        </button>
      </header>

      {status === "loading" && <p className={styles.note}>Loading the run history…</p>}

      {status === "error" && (
        <div className={`card ${styles.empty}`}>
          <h2 className={styles.emptyTitle}>The run history couldn't be loaded</h2>
          <button type="button" className="btn btn-ghost" onClick={retry}>
            Try again
          </button>
        </div>
      )}

      {status === "ready" && runs.length === 0 && (
        <div className={`card ${styles.empty}`}>
          <span className={styles.emptyIcon} aria-hidden="true">
            <FiClock />
          </span>
          <h2 className={styles.emptyTitle}>No runs yet</h2>
          <p className={styles.emptyText}>
            Each run of this API will be listed here. Start a run from the API list, then refresh.
          </p>
        </div>
      )}

      {status === "ready" && runs.length > 0 && (
        <section className={`card ${styles.tableCard}`}>
          <div className={styles.tableHeader}>
            <h2 className={styles.tableTitle}>
              {runs.length} {runs.length === 1 ? "run" : "runs"}
              <span className={styles.tableHint}>Click a run to see every hit</span>
            </h2>
            {anyRunning && <span className={styles.live}>Updating every 5 s</span>}
          </div>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  {columns.map((key) => (
                    <th key={key}>{labelFor(key)}</th>
                  ))}
                  <th className={styles.alignRight}>Details</th>
                </tr>
              </thead>
              <tbody>
                {runs.map((run, index) => {
                  const serial = serialFor(run, index, runs.length);
                  const open = () => setOpenRun({ id: run.id ?? run.Id, serial });
                  return (
                    <tr key={run.id ?? run.Id ?? index} className={styles.clickableRow} onClick={open}>
                      {columns.map((key) => (
                        <td key={key} className={key === "#" ? styles.idCell : undefined}>
                          {isStatusKey(key) && run[key] != null ? (
                            <span className={`${styles.status} ${styles[statusTone(run[key])]}`}>
                              {statusTone(run[key]) === "running" && (
                                <span className={styles.pulse} aria-hidden="true" />
                              )}
                              {String(run[key]).replace(/_/g, " ").toLowerCase()}
                            </span>
                          ) : (
                            formatValue(key, key === "#" ? serial : run[key])
                          )}
                        </td>
                      ))}
                      <td className={styles.alignRight}>
                        <button
                          type="button"
                          className={styles.viewButton}
                          onClick={(event) => {
                            event.stopPropagation();
                            open();
                          }}
                        >
                          View hits
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {openRun && <HitsDialog run={openRun} api={api} onClose={closeHits} />}
    </div>
  );
};

export default RunHistory;
