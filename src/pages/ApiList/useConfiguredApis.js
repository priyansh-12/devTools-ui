import { useCallback, useContext, useEffect, useRef, useState } from "react";
import { AuthContext } from "../../store/AuthContext";
import { useToast } from "../../components/Toast/toastContext";
import { apiUrl, readErrorMessage, NETWORK_ERROR_MESSAGE } from "../../api/client";

// Turns one HttpRequest from the backend into what the list shows.
const toRow = (item) => ({
  id: item.id,
  name: item.requestName ?? item.RequestName ?? "Untitled API",
  method: (item.httpType ?? "GET").toUpperCase(),
  endPoint: item.endPoint ?? "",
  project: item.project?.projectName ?? "—",
  totalRequest: item.totalRequest,
  concurrencyNumber: item.concurrencyNumber,
});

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
        const response = await fetch(
          apiUrl(`/http-request/get-configured-apis?userId=${user.id}`)
        );
        if (!response.ok) {
          toast.error("Unable to load your APIs", await readErrorMessage(response));
          setStatus("error");
          return;
        }
        const data = await response.json();
        const list = Array.isArray(data) ? data : [];
        setApis(list.filter((item) => !item.isDeleted).map(toRow));
        setStatus("ready");
      } catch (error) {
        console.error("Unable to load configured APIs:", error);
        toast.error("Unable to load your APIs", NETWORK_ERROR_MESSAGE);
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

  const reload = () => {
    setStatus("loading");
    return fetchApis();
  };

  // Not signed in (e.g. the page was refreshed): nothing to load.
  return { apis, status: user ? status : "signedOut", reload };
};

export default useConfiguredApis;
