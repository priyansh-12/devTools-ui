import { useContext, useState } from "react";
import { LuRefreshCw } from "react-icons/lu";
import CreateProjectButton from "./CreateProjectButton";
import styles from "./dashboard.module.css";
import { ProjectList } from "../../store/ProjectContext";
import { useToast } from "../../components/Toast/toastContext";

const ProjectHeadingAndButton = ({ setShowForm }) => {
  const { getData } = useContext(ProjectList);
  const [refreshing, setRefreshing] = useState(false);
  const toast = useToast();

  // Re-fetch the logged-in user's projects from the backend.
  const refreshProjects = async () => {
    setRefreshing(true);
    try {
      const loaded = await getData();
      if (loaded) {
        toast.success("Projects refreshed");
      }
    } finally {
      setRefreshing(false);
    }
  };

  return (
    <div className={styles.sectionHeader}>
      <div className={styles.titleGroup}>
        <h2 className={styles.yourProjects}>Your Projects</h2>
        <button
          type="button"
          className={styles.refreshButton}
          onClick={refreshProjects}
          disabled={refreshing}
          title="Refresh projects"
          aria-label="Refresh projects"
        >
          <LuRefreshCw className={refreshing ? styles.spinning : ""} />
        </button>
      </div>
      <CreateProjectButton setShowForm={setShowForm} />
    </div>
  );
};

export default ProjectHeadingAndButton;
