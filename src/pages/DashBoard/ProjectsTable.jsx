import { Link } from "react-router-dom";
import { FaPlus } from "react-icons/fa6";
import { FiFolderPlus } from "react-icons/fi";
import ProjectHeadingAndButton from "./ProjectHeadingAndButton";
import styles from "./dashboard.module.css";

// The user's projects with real API counts (from GET /http-request/get-configured-apis).
const ProjectsTable = ({ projects, apis, loading, onCreateProject }) => {
  const apisOf = (project) => apis.filter((api) => String(api.projectId) === String(project.id));

  return (
    <section className={`card ${styles.section}`}>
      <ProjectHeadingAndButton setShowForm={onCreateProject} />

      {loading && <p className={styles.sectionEmpty}>Loading projects…</p>}

      {!loading && projects.length === 0 && (
        <div className={styles.emptyState}>
          <span className={styles.emptyIcon} aria-hidden="true">
            <FiFolderPlus />
          </span>
          <p className={styles.emptyTitle}>No projects yet</p>
          <p className={styles.emptyText}>A project groups the APIs you test and the tables they use.</p>
          <button type="button" className="btn btn-primary" onClick={onCreateProject}>
            <FaPlus />
            Create your first project
          </button>
        </div>
      )}

      {!loading && projects.length > 0 && (
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Project</th>
                <th>APIs</th>
                <th>Status</th>
                <th className={styles.alignRight}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {projects.map((project, index) => {
                const projectApis = apisOf(project);
                const running = projectApis.filter((api) => api.running).length;
                return (
                  <tr key={project.id ?? `project-${index}`}>
                    <td>
                      <div className={styles.cellTitle}>{project.projectName}</div>
                      {project.projectDescription && (
                        <div className={styles.cellSub}>{project.projectDescription}</div>
                      )}
                    </td>
                    <td className={styles.mono}>{projectApis.length}</td>
                    <td>
                      {running > 0 ? (
                        <span className={styles.chipRunning}>
                          <span className={styles.liveDot} aria-hidden="true" />
                          {running} running
                        </span>
                      ) : (
                        <span className={styles.chipIdle}>{projectApis.length ? "Idle" : "No APIs yet"}</span>
                      )}
                    </td>
                    <td className={styles.alignRight}>
                      <Link
                        to={project.id != null ? `/apirunner/new?project=${project.id}` : "/apirunner/new"}
                        className={styles.rowLink}
                      >
                        <FaPlus aria-hidden="true" /> New API
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};

export default ProjectsTable;
