import { useContext, useState } from "react";
import { AuthContext } from "../../store/AuthContext";
import styles from "./dashboard.module.css";
import StatContainer from "./StatContainer";
import 'bootstrap/dist/css/bootstrap.min.css';
import CreateProjectForm from "./CreateProjectForm";
import ProjectList from "./ProjectList";

const DashBoard = () => {

    const { user } = useContext(AuthContext);
    const [showForm ,setShowForm] = useState(false);

    return (
<>
        <h1 className={styles.welcomeBackTxt}>Welcome Back, Priyansh</h1>
       <StatContainer />
       <h2 className={styles.yourProjects}>Your Projects</h2>
     <button  type="button"  className= {styles.createButton} onClick={() => setShowForm(true)}>
         <span className="plus-icon">+</span>
  <span>Create Project</span>
      
        </button>
    
       {showForm && <CreateProjectForm setShowForm={setShowForm} user={user} />}
       <ProjectList user={user} />  
  </>
    );
}

export default DashBoard;