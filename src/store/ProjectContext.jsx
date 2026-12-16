import { createContext, useContext, useRef, useState } from "react";
import { AuthContext } from "./AuthContext";
import { apiUrl } from "../api/client";

export const ProjectList = createContext(null);

const ProjectContext = ({ children }) => {
  const [projectList, setProjectList] = useState(null);
  const { user } = useContext(AuthContext);

  // The request currently in flight, if any. If a second caller asks for the list
  // while one request is still running (e.g. React StrictMode running effects twice
  // in development), it reuses that request instead of sending another one.
  const inFlight = useRef(null);

  const fetchProjectList = async () => {
    try {
      const response = await fetch(
        apiUrl(`/projects/get-projects-by-userId?userId=${user.id}`)
      );
      if (!response.ok) {
        throw new Error("Failed to fetch projects");
      }
      setProjectList(await response.json());
    } catch (error) {
      console.error("Unable to fetch the data:", error);
    }
  };

  const showProjectList = () => {
    if (!user) {
      // Not logged in (e.g. page was refreshed): nothing to fetch yet.
      return Promise.resolve();
    }
    if (!inFlight.current) {
      inFlight.current = fetchProjectList().finally(() => {
        inFlight.current = null;
      });
    }
    return inFlight.current;
  };

  const getData = () => showProjectList();

  return (
    <ProjectList.Provider value={{ showProjectList, projectLists: projectList, getData }}>
      {children}
    </ProjectList.Provider>
  );
};

export default ProjectContext;
