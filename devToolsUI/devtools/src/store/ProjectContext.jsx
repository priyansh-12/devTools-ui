
import { createContext, useContext, useState } from "react";
import { AuthContext } from "./AuthContext";

export const ProjectList = createContext(null);


const ProjectContext = ({ children }) => {
  const [projectList, setProjectList] = useState(null);
const{user} = useContext(AuthContext);
  const showProjectList = async () => {
    if (!user) {
      // Not logged in (e.g. page was refreshed): nothing to fetch yet.
      return;
    }
    try {
      console.log("Going to hit the backend");

const response = await fetch(
  `http://localhost:8082/projects/get-projects-by-userId?userId=${user.id}`,
  {
    method: "GET",
  }
);
      if (!response.ok) {
        throw new Error("Failed to fetch projects");
      }

      const list = await response.json();

      console.log("List Received", list);
      setProjectList(list);
    } catch (error) {
      console.error("Unable to fetch the data:", error);
    }
  };

  const getData = () => showProjectList();

  return (
    <ProjectList.Provider value={{ showProjectList, projectLists: projectList, getData }}>
      {children}
    </ProjectList.Provider>
  );
};

export default ProjectContext;
