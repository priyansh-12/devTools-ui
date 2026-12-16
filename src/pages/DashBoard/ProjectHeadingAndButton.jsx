import CreateProjectButton from "./CreateProjectButton";
import styles from "./dashboard.module.css";

const ProjectHeadingAndButton = ({ setShowForm }) => {
  return (
    <div className={styles.sectionHeader}>
      <h2 className={styles.yourProjects}>Your Projects</h2>
      <CreateProjectButton setShowForm={setShowForm} />
    </div>
  );
};

export default ProjectHeadingAndButton;
