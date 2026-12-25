import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../store/AuthContext";
import { ProjectList } from "../../store/ProjectContext";
import { displayName } from "../../store/displayName";
import useConfiguredApis from "../ApiList/useConfiguredApis";
import { fetchDashboardData, toDashboardCounts } from "../../api/dashboard";
import CreateProjectForm from "./CreateProjectForm";
import StatTiles from "./StatTiles";
import ProjectsTable from "./ProjectsTable";
import QuickActions from "./QuickActions";
import styles from "./dashboard.module.css";

const DashBoard = () => {
  const { user } = useContext(AuthContext);
  const { projectLists, getData } = useContext(ProjectList);
  const { apis, status: apisStatus } = useConfiguredApis();
  const [showForm, setShowForm] = useState(false);
  const [projectsLoading, setProjectsLoading] = useState(true);
  const name = displayName(user);

  useEffect(() => {
    getData().finally(() => setProjectsLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Counts from GET /dash-boards/get-dashboard-data for the signed-in user.
  // Re-asked whenever the number of running APIs changes, so "Running now" stays current.
  const [counts, setCounts] = useState(null);
  const userId = user?.id;
  const listRunning = apis.filter((api) => api.running).length;
  useEffect(() => {
    if (userId == null) return;
    let cancelled = false;
    fetchDashboardData(userId)
      .then((data) => {
        if (!cancelled) setCounts(toDashboardCounts(data));
      })
      .catch((error) => console.error("Unable to load the dashboard data:", error));
    return () => {
      cancelled = true;
    };
  }, [userId, listRunning]);

  const projects = projectLists ?? [];
  // Prefer the dashboard API's numbers; fall back to counting the lists.
  const fromLists = {
    projects: projectsLoading ? null : projects.length,
    apis: apisStatus === "ready" ? apis.length : null,
    running: apisStatus === "ready" ? listRunning : null,
  };
  const openCreateProject = () => setShowForm(true);

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.welcomeBackTxt}>Welcome back{name ? `, ${name}` : ""}</h1>
        <p className={styles.subtitle}>Here's what's happening across your projects.</p>
      </header>

      <div className={styles.layout}>
        <div className={styles.main}>
          <StatTiles
            projectCount={counts?.projects ?? fromLists.projects}
            apiCount={counts?.apis ?? fromLists.apis}
            runningCount={counts?.running ?? fromLists.running}
          />
          <ProjectsTable
            projects={projects}
            apis={apis}
            loading={projectsLoading}
            onCreateProject={openCreateProject}
          />
        </div>

        <aside className={styles.side} aria-label="Shortcuts">
          <QuickActions onCreateProject={openCreateProject} />
        </aside>
      </div>

      {showForm && <CreateProjectForm setShowForm={setShowForm} user={user} />}
    </div>
  );
};

export default DashBoard;
