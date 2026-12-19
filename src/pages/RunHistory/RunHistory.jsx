import { useCallback, useContext, useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { FaArrowLeft, FaPlay } from "react-icons/fa6";
import { FiClock, FiEdit2, FiRefreshCw } from "react-icons/fi";
import { AuthContext } from "../../store/AuthContext";
import { useToast } from "../../components/Toast/toastContext";
import { NETWORK_ERROR_MESSAGE } from "../../api/client";
import { executeApi, fetchConfiguredApis, fetchExecutions } from "../../api/httpRequests";
import { columnsFor, formatValue, isStatusKey, labelFor, newestFirst, statusTone } from "./executionColumns";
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
  const [starting, setStarting] = useState(false);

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

  const retry = () => {
    setStatus("loading");
    loadRuns();
  };

  const runNow = async () => {
    setStarting(true);
    try {
      await executeApi(apiId);
      toast.success("Run started", api ? `"${api.name}" is running.` : undefined);
      await loadRuns({ quiet: true });
    } catch (error) {
      toast.error("Unable to run the API", errorText(error));
    } finally {
      setStarting(false);
    }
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
            <p className={styles.subtitle}>
              {api.name}
              <span className={styles.method}>{api.method}</span>
              <span className={styles.endpoint}>{api.endPoint}</span>
            </p>
          ) : (
            <p className={styles.subtitle}>Every run of this API, newest first.</p>
          )}
        </div>
        <div className={styles.headerActions}>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={retry}
            disabled={status === "loading"}
            aria-label="Refresh run history"
            title="Refresh"
          >
            <FiRefreshCw />
          </button>
          <Link to={`/apirunner/${apiId}`} className={`btn btn-ghost ${styles.linkButton}`}>
            <FiEdit2 />
            Edit API
          </Link>
          <button type="button" className="btn btn-primary" onClick={runNow} disabled={starting}>
            <FaPlay />
            {starting ? "Starting…" : "Run now"}
          </button>
        </div>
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
          <p className={styles.emptyText}>Run this API and each run will be listed here.</p>
          <button type="button" className="btn btn-primary" onClick={runNow} disabled={starting}>
            <FaPlay />
            Run your first test
          </button>
        </div>
      )}

      {status === "ready" && runs.length > 0 && (
        <section className={`card ${styles.tableCard}`}>
          <div className={styles.tableHeader}>
            <h2 className={styles.tableTitle}>
              {runs.length} {runs.length === 1 ? "run" : "runs"}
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
                </tr>
              </thead>
              <tbody>
                {runs.map((run, index) => (
                  <tr key={run.id ?? run.Id ?? index}>
                    {columns.map((key) => (
                      <td key={key} className={/^id$/i.test(key) ? styles.idCell : undefined}>
                        {isStatusKey(key) && run[key] != null ? (
                          <span className={`${styles.status} ${styles[statusTone(run[key])]}`}>
                            {statusTone(run[key]) === "running" && (
                              <span className={styles.pulse} aria-hidden="true" />
                            )}
                            {String(run[key]).replace(/_/g, " ").toLowerCase()}
                          </span>
                        ) : (
                          formatValue(key, run[key])
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
};

export default RunHistory;
