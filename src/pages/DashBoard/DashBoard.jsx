import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../store/AuthContext";
import { ProjectList } from "../../store/ProjectContext";
import { displayName } from "../../store/displayName";
import useConfiguredApis from "../ApiList/useConfiguredApis";
import CreateProjectForm from "./CreateProjectForm";
import StatTiles from "./StatTiles";
import ProjectsTable from "./ProjectsTable";
import RecentRuns from "./RecentRuns";
import QuickActions from "./QuickActions";
import GettingStarted from "./GettingStarted";
import RecentActivity from "./RecentActivity";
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

  const projects = projectLists ?? [];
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
            projectCount={projectsLoading ? null : projects.length}
            apiCount={apisStatus === "ready" ? apis.length : null}
            runningCount={apisStatus === "ready" ? apis.filter((api) => api.running).length : null}
          />
          <ProjectsTable
            projects={projects}
            apis={apis}
            loading={projectsLoading}
            onCreateProject={openCreateProject}
          />
          <RecentRuns />
        </div>

        <aside className={styles.side} aria-label="Shortcuts and activity">
          <QuickActions onCreateProject={openCreateProject} />
          <GettingStarted
            hasProject={projects.length > 0}
            hasApi={apis.length > 0}
            onCreateProject={openCreateProject}
          />
          <RecentActivity />
        </aside>
      </div>

      {showForm && <CreateProjectForm setShowForm={setShowForm} user={user} />}
    </div>
  );
};

export default DashBoard;
