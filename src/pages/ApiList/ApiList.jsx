import { useContext, useEffect, useMemo, useState } from "react";
import { ProjectList } from "../../store/ProjectContext";
import { useNavigate } from "react-router-dom";
import { FiSearch, FiUpload } from "react-icons/fi";
import { FaPlus, FaPlay } from "react-icons/fa6";
import { useToast } from "../../components/Toast/toastContext";
import { NETWORK_ERROR_MESSAGE } from "../../api/client";
import { executeApi } from "../../api/httpRequests";
import ApiRow from "./ApiRow";
import useConfiguredApis from "./useConfiguredApis";
import styles from "./apiList.module.css";

const ApiList = () => {
  const navigate = useNavigate();
  const toast = useToast();
  const { apis: rawApis, status, reload, refresh } = useConfiguredApis();
  const { projectLists, showProjectList } = useContext(ProjectList);

  // Some responses carry only the project id: take the name from the user's projects.
  const apis = useMemo(
    () =>
      rawApis.map((api) => ({
        ...api,
        project:
          api.project ??
          projectLists?.find((project) => String(project.id) === String(api.projectId))?.projectName ??
          "—",
      })),
    [rawApis, projectLists]
  );
  useEffect(() => {
    if (!projectLists) showProjectList();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  // Ids whose Run was clicked and whose request to the backend hasn't answered yet.
  const [startingIds, setStartingIds] = useState(() => new Set());
  const [search, setSearch] = useState("");
  const [selectedIds, setSelectedIds] = useState(() => new Set());

  const visible = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return apis;
    return apis.filter(
      (api) => api.name.toLowerCase().includes(query) || api.endPoint.toLowerCase().includes(query)
    );
  }, [apis, search]);

  const allVisibleSelected = visible.length > 0 && visible.every((api) => selectedIds.has(api.id));
  const someVisibleSelected = visible.some((api) => selectedIds.has(api.id));

  const toggleOne = (id) => {
    setSelectedIds((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleAll = () => {
    setSelectedIds((current) => {
      const next = new Set(current);
      visible.forEach((api) => (allVisibleSelected ? next.delete(api.id) : next.add(api.id)));
      return next;
    });
  };

  const runApis = async (list) => {
    const toRun = list.filter((api) => !api.running && !startingIds.has(api.id));
    if (toRun.length === 0) return;

    setStartingIds((current) => new Set([...current, ...toRun.map((api) => api.id)]));
    const results = await Promise.allSettled(toRun.map((api) => executeApi(api.id)));
    setStartingIds((current) => {
      const next = new Set(current);
      toRun.forEach((api) => next.delete(api.id));
      return next;
    });

    const failed = results
      .map((result, index) => ({ result, api: toRun[index] }))
      .filter(({ result }) => result.status === "rejected");
    const started = toRun.length - failed.length;

    if (started > 0) {
      toast.success(
        "Run started",
        started === 1 && toRun.length === 1 ? `"${toRun[0].name}" is running.` : `${started} APIs are running.`
      );
    }
    failed.forEach(({ result, api }) => {
      const reason = result.reason?.fromBackend ? result.reason.message : NETWORK_ERROR_MESSAGE;
      toast.error(`Unable to run "${api.name}"`, reason);
    });

    setSelectedIds(new Set());
    // Pick up the "running" status from the backend.
    await refresh();
  };

  const selectedApis = apis.filter((api) => selectedIds.has(api.id));
  const selectedRunnable = selectedApis.filter((api) => !api.running);

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>API Runner</h1>
          <p className={styles.subtitle}>
            Every API you've configured. Run one, run a batch, or set up a new one.
          </p>
        </div>
        <div className={styles.headerActions}>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => toast.info("Import cURL / Postman", "Importing isn't available yet.")}
          >
            <FiUpload />
            Import cURL / Postman
          </button>
          <button type="button" className="btn btn-primary" onClick={() => navigate("/apirunner/new")}>
            <FaPlus />
            New API
          </button>
        </div>
      </header>

      <div className={styles.toolbar}>
        <label className={styles.search}>
          <FiSearch className={styles.searchIcon} aria-hidden="true" />
          <input
            type="search"
            className="input"
            placeholder="Search by name or endpoint"
            aria-label="Search APIs by name or endpoint"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </label>
        {selectedRunnable.length > 0 && (
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => runApis(selectedRunnable)}
            disabled={startingIds.size > 0}
          >
            <FaPlay />
            Run {selectedRunnable.length} selected
          </button>
        )}
      </div>

      <div className={`card ${styles.tableCard}`}>
        <table className={styles.list}>
          <thead>
            <tr>
              <th className={styles.checkCell}>
                <input
                  type="checkbox"
                  className={styles.check}
                  checked={allVisibleSelected}
                  ref={(el) => {
                    if (el) el.indeterminate = someVisibleSelected && !allVisibleSelected;
                  }}
                  onChange={toggleAll}
                  disabled={visible.length === 0}
                  aria-label="Select all APIs"
                />
              </th>
              <th>API</th>
              <th>Project</th>
              <th>Load</th>
              <th className={styles.actionsHead}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {status === "ready" && visible.map((api) => (
              <ApiRow
                key={api.id}
                api={api}
                selected={selectedIds.has(api.id)}
                onToggle={toggleOne}
                starting={startingIds.has(api.id)}
                onEdit={(item) => navigate(`/apirunner/${item.id}`)}
                onHistory={(item) => navigate(`/apirunner/${item.id}/history`)}
                onRun={runApis}
              />
            ))}
          </tbody>
        </table>

        {status === "loading" && <p className={styles.empty}>Loading your APIs…</p>}

        {status === "signedOut" && (
          <p className={styles.empty}>You're signed out. Sign in again to see your APIs.</p>
        )}

        {status === "error" && (
          <div className={styles.empty}>
            <p>Your APIs couldn't be loaded.</p>
            <button type="button" className="btn btn-ghost" onClick={reload}>
              Try again
            </button>
          </div>
        )}

        {status === "ready" && visible.length === 0 && (
          <p className={styles.empty}>
            {apis.length === 0
              ? "No APIs yet. Click New API to configure your first one."
              : `No APIs match "${search.trim()}".`}
          </p>
        )}
      </div>
    </div>
  );
};

export default ApiList;
