import { useEffect, useState } from "react";
import ProjectDiv from "./ProjectDiv";
import styles from './projectDiv.module.css'

const ProjectList = ({user}) => {

    console.log("User ID: going to hit the Project ", user.id);
    const [userData, setUserData] = useState([]);

    useEffect(() => {
        const fetchProjects = async () => {
     const response = await fetch(
          "http://localhost:8082/projects/get-projects-userId?userId=" +
            user.id,
          {
            method: "GET",
          }
        );

        if (!response.ok) {
          console.error("Failed to fetch projects");
        }
        setUserData(await response.json());
    }
    });

    return (
        <>
           <div className={styles.ProjectDivContainer}>
        
        {userData.map((project) => (
  <ProjectDiv key={project.id} project={project} />
))}
      </div>
        </>
    );
}

export default ProjectList;