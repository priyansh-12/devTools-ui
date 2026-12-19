import { useCallback, useContext, useEffect, useRef, useState } from "react";
import { AuthContext } from "../../store/AuthContext";
import { useToast } from "../../components/Toast/toastContext";
import { NETWORK_ERROR_MESSAGE } from "../../api/client";
import { fetchConfiguredApis, isRunning } from "../../api/httpRequests";

// Turns one HttpRequest from the backend into what the list shows.
const toRow = (item) => ({
  id: item.id,
  name: item.requestName ?? item.RequestName ?? "Untitled API",
  method: (item.httpType ?? "GET").toUpperCase(),
  endPoint: item.endPoint ?? "",
  projectId: item.project?.id ?? item.project?.Id ?? null,
  project: item.project?.projectName ?? null, // null: look the name up by projectId
  totalRequest: item.totalRequest,
  concurrencyNumber: item.concurrencyNumber,
  running: isRunning(item.status),
});

// While any API is running, the list re-checks the backend this often.
const POLL_MS = 5000;

/**
 * Loads the APIs the signed-in user has configured:
 *   GET /http-request/get-configured-apis?userId={id}
 * status is "loading" | "ready" | "error" | "signedOut".
 */
const useConfiguredApis = () => {
  const { user } = useContext(AuthContext);
  const toast = useToast();
  const [apis, setApis] = useState([]);
  const [status, setStatus] = useState("loading");
  const inFlight = useRef(null);

  const fetchApis = useCallback(() => {
    if (!user) return Promise.resolve();
    // Reuse a request that is still running (e.g. StrictMode running effects twice).
    if (inFlight.current) return inFlight.current;

    inFlight.current = (async () => {
      try {
        const list = await fetchConfiguredApis(user.id);
        setApis(list.map(toRow));
        setStatus("ready");
      } catch (error) {
        console.error("Unable to load configured APIs:", error);
        toast.error("Unable to load your APIs", error.fromBackend ? error.message : NETWORK_ERROR_MESSAGE);
        setStatus("error");
      } finally {
        inFlight.current = null;
      }
    })();
    return inFlight.current;
  }, [user, toast]);

  useEffect(() => {
    fetchApis();
  }, [fetchApis]);

  // Keep the "Running" labels current: re-fetch quietly while anything is running.
  const anyRunning = apis.some((api) => api.running);
  useEffect(() => {
    if (!anyRunning) return;
    const timer = setInterval(fetchApis, POLL_MS);
    return () => clearInterval(timer);
  }, [anyRunning, fetchApis]);

  const reload = () => {
    setStatus("loading");
    return fetchApis();
  };

  // Not signed in (e.g. the page was refreshed): nothing to load.
  // refresh: re-fetch without showing the loading state (e.g. after starting a run).
  return { apis, status: user ? status : "signedOut", reload, refresh: fetchApis };
};

export default useConfiguredApis;
