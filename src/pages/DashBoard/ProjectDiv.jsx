import styles from './projectDiv.module.css';

const ProjectDiv = ({ project }) => {
  return (
    <div className={`card ${styles.projectCard}`}>
      <h3 className={styles.projectName}>{project.projectName}</h3>
      {project.projectDescription && (
        <p className={styles.projectDescription}>{project.projectDescription}</p>
      )}
    </div>
  );
};

export default ProjectDiv;
