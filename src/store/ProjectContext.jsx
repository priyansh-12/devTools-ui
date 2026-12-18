import { createContext, useContext, useRef, useState } from "react";
import { AuthContext } from "./AuthContext";
import { apiUrl, readErrorMessage, NETWORK_ERROR_MESSAGE } from "../api/client";
import { useToast } from "../components/Toast/toastContext";

export const ProjectList = createContext(null);

// One shape for a project everywhere in the UI, whatever casing the backend uses
// for its keys (e.g. "Id" or "id").
const toProject = (item) => ({
  id: item.id ?? item.Id ?? item.ID,
  projectName: item.projectName ?? item.ProjectName ?? "",
  projectDescription: item.projectDescription ?? item.ProjectDescription ?? item.description ?? "",
});

const ProjectContext = ({ children }) => {
  const [projectList, setProjectList] = useState(null);
  const { user } = useContext(AuthContext);
  const toast = useToast();

  // The request currently in flight, if any. If a second caller asks for the list
  // while one request is still running (e.g. React StrictMode running effects twice
  // in development), it reuses that request instead of sending another one.
  const inFlight = useRef(null);

  // Resolves to true when the list was loaded, false when it failed
  // (the failure is shown to the user as a snackbar).
  const fetchProjectList = async () => {
    try {
      const response = await fetch(
        apiUrl(`/projects/get-projects-by-userId?userId=${user.id}`)
      );
      if (!response.ok) {
        toast.error("Unable to load your projects", await readErrorMessage(response));
        return false;
      }
      const data = await response.json();
      setProjectList(Array.isArray(data) ? data.map(toProject) : []);
      return true;
    } catch (error) {
      console.error("Unable to fetch the data:", error);
      toast.error("Unable to load your projects", NETWORK_ERROR_MESSAGE);
      return false;
    }
  };

  const showProjectList = () => {
    if (!user) {
      // Not logged in (e.g. page was refreshed): nothing to fetch yet.
      return Promise.resolve(false);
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
