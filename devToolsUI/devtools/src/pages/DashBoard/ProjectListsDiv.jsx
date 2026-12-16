import { useContext, useEffect, useState } from "react";
import ProjectDiv from "./ProjectDiv";
import styles from './projectDiv.module.css'
import { ProjectList } from "../../store/ProjectContext";

const ProjectListsDiv = () => {
  const [loading, setLoading] = useState(true);

  const { projectLists, getData } = useContext(ProjectList);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setLoading(true);
        await getData();
      } catch (error) {
        console.error("Failed to fetch projects:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  if (loading) {
    return <p>Loading projects...</p>;
  }

  return (
    <div className={styles.ProjectDivContainer}>
      {(projectLists ?? []).map((project) => (
        <ProjectDiv
          key={project.id}
          project={project}
        />
      ))}
    </div>
  );
};

export default ProjectListsDiv;