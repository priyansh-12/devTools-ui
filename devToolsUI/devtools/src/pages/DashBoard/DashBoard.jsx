import { useContext, useState } from "react";
import { AuthContext } from "../../store/AuthContext";
import styles from "./dashboard.module.css";
import StatContainer from "./StatContainer";
import 'bootstrap/dist/css/bootstrap.min.css';
import CreateProjectForm from "./CreateProjectForm";
import ProjectList from "./ProjectList";
import CreateProjectButton from "./CreateProjectButton";

const DashBoard = () => {

    const { user } = useContext(AuthContext);
    const [showForm ,setShowForm] = useState(false);
    const[refreshed,setRefreshed] = useState(false);
    return (
<>
        <div className={styles.headerDiv}>
                    <div> <h1 className={styles.welcomeBackTxt}>Welcome Back, Priyansh</h1></div>

        <CreateProjectButton setShowForm={setShowForm}/>
        </div>
       <StatContainer />
       <h2 className={styles.yourProjects}>Your Projects</h2>
        
        
       {showForm && <CreateProjectForm setShowForm={setShowForm} user={user} setRefreshed={setRefreshed}/>}
       <ProjectList user={user} refreshed={refreshed}/> 
     
  </>
    );
}

export default DashBoard;