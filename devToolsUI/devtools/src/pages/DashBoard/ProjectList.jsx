import { useEffect, useState } from "react";
import ProjectDiv from "./ProjectDiv";
import styles from './projectDiv.module.css'

const ProjectList = ({user,refreshed}) => {

    console.log("User ID: going to hit the Project ", user.id);
    const [userData, setUserData] = useState([]);
     

   useEffect(() => {
    const fetchProjects = async () => {
        try {
            const response = await fetch(
                `http://localhost:8082/projects/get-projects--by-userId?userId=${user.id}`,
                {
                    method: "GET",
                }
            );

            if (!response.ok) {
                throw new Error("Failed to fetch projects");
            }

            const data = await response.json();
            console.log("Fetched projects:", data);

            setUserData(data);
        } catch (error) {
            console.error("Error fetching projects:", error);
        }
    };

    console.log("GOing to fetch the Project");
    fetchProjects();
    console.log("Fetched the Data successFully");
    

},[refreshed]);    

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