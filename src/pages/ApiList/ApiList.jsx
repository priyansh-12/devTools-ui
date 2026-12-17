import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiSearch, FiUpload } from "react-icons/fi";
import { FaPlus, FaPlay } from "react-icons/fa6";
import { useToast } from "../../components/Toast/toastContext";
import ApiRow from "./ApiRow";
import useConfiguredApis from "./useConfiguredApis";
import styles from "./apiList.module.css";

const ApiList = () => {
  const navigate = useNavigate();
  const toast = useToast();
  const { apis, status, reload } = useConfiguredApis();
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

  // TODO: call the backend's run endpoint once it exists.
  const runApis = (list) => {
    const what = list.length === 1 ? `"${list[0].name}"` : `${list.length} APIs`;
    toast.info(`Run ${what}`, "Running isn't connected to the backend yet.");
  };

  const selectedApis = apis.filter((api) => selectedIds.has(api.id));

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
        {selectedApis.length > 0 && (
          <button type="button" className="btn btn-primary" onClick={() => runApis(selectedApis)}>
            <FaPlay />
            Run {selectedApis.length} selected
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
                onEdit={(item) => navigate(`/apirunner/${item.id}`)}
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
