import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiPlus, FiSearch } from "react-icons/fi";
import { LuWorkflow } from "react-icons/lu";
import { useToast } from "../../components/Toast/toastContext";
import DummyTag from "../../components/DummyTag/DummyTag";
import { DUMMY_ER_DIAGRAMS_API, dummyErDiagrams } from "../../dummy/erDiagramsDummy";
import { isThisMonth, timeAgo } from "./timeAgo";
import styles from "./erDiagrams.module.css";

// Icon colour per project, so diagrams of the same project look alike.
const TONES = ["lime", "blue", "amber"];

// /erdiagram: every ER diagram of the user, grouped by project.
const ErDiagramList = () => {
  const toast = useToast();
  const navigate = useNavigate();
  const createDiagram = () => navigate("/erdiagram/new");
  // TODO: load from the backend once the endpoint exists.
  const [diagrams] = useState(dummyErDiagrams);
  const [search, setSearch] = useState("");
  const [projectId, setProjectId] = useState("all");

  const projects = useMemo(() => {
    const seen = new Map();
    diagrams.forEach((d) => {
      if (!seen.has(d.projectId)) seen.set(d.projectId, { id: d.projectId, name: d.projectName });
    });
    return [...seen.values()];
  }, [diagrams]);

  const toneOf = (id) => TONES[projects.findIndex((p) => p.id === id) % TONES.length];

  const shown = useMemo(() => {
    const query = search.trim().toLowerCase();
    return diagrams.filter(
      (d) =>
        (projectId === "all" || String(d.projectId) === projectId) &&
        (!query || d.name.toLowerCase().includes(query))
    );
  }, [diagrams, search, projectId]);

  const thisMonth = diagrams.filter((d) => isThisMonth(d.createdAt)).length;
  const tables = diagrams.reduce((sum, d) => sum + (d.tables ?? 0), 0);
  const relations = diagrams.reduce((sum, d) => sum + (d.relations ?? 0), 0);

  // Saved diagrams can't be opened until the backend stores them.
  const comingSoon = () => toast.info("Opening saved diagrams comes next", "For now, use Create ER diagram to draw a new one.");

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>ER diagrams</h1>
          <p className={styles.subtitle}>Every database plan you've drawn, grouped by project.</p>
        </div>
        <button type="button" className="btn btn-primary" onClick={createDiagram}>
          <FiPlus aria-hidden="true" /> Create ER diagram
        </button>
      </header>

      <div className={styles.tiles}>
        <div className={`${styles.tile} ${styles.tileDark}`}>
          <span className={styles.tileLabel}>
            Diagrams created <DummyTag api={DUMMY_ER_DIAGRAMS_API} />
          </span>
          <span className={styles.tileValueRow}>
            <span className={styles.tileValue}>{diagrams.length}</span>
            {thisMonth > 0 && <span className={styles.monthChip}>+{thisMonth} this month</span>}
          </span>
          <span className={styles.tileSub}>
            Across {projects.length} {projects.length === 1 ? "project" : "projects"}
          </span>
        </div>

        <div className={`card ${styles.tile}`}>
          <span className={styles.tileLabel}>
            Tables planned <DummyTag api={DUMMY_ER_DIAGRAMS_API} />
          </span>
          <span className={styles.tileValue}>{tables}</span>
          <span className={styles.tileSub}>
            {relations} {relations === 1 ? "relationship" : "relationships"} across all diagrams
          </span>
        </div>
      </div>

      <section className={`card ${styles.listCard}`}>
        <div className={styles.listHeader}>
          <h2 className={styles.listTitle}>
            All {diagrams.length} {diagrams.length === 1 ? "diagram" : "diagrams"}
            <DummyTag api={DUMMY_ER_DIAGRAMS_API} />
          </h2>
          <div className={styles.filters}>
            <label className={styles.search}>
              <FiSearch className={styles.searchIcon} aria-hidden="true" />
              <span className="sr-only">Search diagrams by name</span>
              <input
                type="search"
                className="input"
                placeholder="Search by name"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </label>
            <label className={styles.projectFilter}>
              <span>Project</span>
              <select className="input" value={projectId} onChange={(event) => setProjectId(event.target.value)}>
                <option value="all">All projects</option>
                {projects.map((p) => (
                  <option key={p.id} value={String(p.id)}>
                    {p.name}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Diagram</th>
                <th>Project</th>
                <th className={styles.num}>Tables</th>
                <th className={styles.num}>Relations</th>
                <th>Database</th>
                <th>Last edited</th>
                <th>
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {shown.map((d) => (
                <tr key={d.id} className={styles.row} onClick={comingSoon}>
                  <td>
                    <span className={styles.nameCell}>
                      <span className={`${styles.diagramIcon} ${styles[toneOf(d.projectId)]}`} aria-hidden="true">
                        <LuWorkflow />
                      </span>
                      <span className={styles.name}>{d.name}</span>
                    </span>
                  </td>
                  <td>
                    <span className={styles.projectChip}>{d.projectName}</span>
                  </td>
                  <td className={styles.num}>{d.tables}</td>
                  <td className={styles.num}>{d.relations}</td>
                  <td className={styles.muted}>{d.database}</td>
                  <td className={styles.muted} title={new Date(d.updatedAt).toLocaleString()}>
                    {timeAgo(d.updatedAt)}
                  </td>
                  <td className={styles.actions}>
                    <button
                      type="button"
                      className={styles.openButton}
                      onClick={(event) => {
                        event.stopPropagation();
                        comingSoon();
                      }}
                      aria-label={`Open ${d.name}`}
                    >
                      Open
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {diagrams.length === 0 && (
          <div className={styles.empty}>
            <p>No ER diagrams yet.</p>
            <button type="button" className="btn btn-primary" onClick={createDiagram}>
              <FiPlus aria-hidden="true" /> Create your first diagram
            </button>
          </div>
        )}
        {diagrams.length > 0 && shown.length === 0 && (
          <p className={styles.empty}>
            No diagrams match{search.trim() ? ` "${search.trim()}"` : ""}
            {projectId !== "all" ? " in this project" : ""}.
          </p>
        )}
      </section>
    </div>
  );
};

export default ErDiagramList;
