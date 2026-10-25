import { useEffect, useState } from "react";
import ProjectDiv from "./ProjectDiv";
import styles from './projectDiv.module.css'

const ProjectList = ({user,refreshed}) => {

    console.log("User ID: going to hit the Project ", user.id);
   
     
  const {
    projects,
    loading,
    error,
    showProjectList,
  } = useProjectList();

    return (
        <>
           <div className={styles.ProjectDivContainer}>
        
        {projects.map((project) => (
  <ProjectDiv key={project.id} project={project} />
))}
      </div>
        </>
    );
}

export default ProjectList;