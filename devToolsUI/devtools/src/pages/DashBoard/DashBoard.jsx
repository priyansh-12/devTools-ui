import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../store/AuthContext";
import styles from "./dashboard.module.css";
import StatContainer from "./StatContainer";
import 'bootstrap/dist/css/bootstrap.min.css';
import CreateProjectForm from "./CreateProjectForm";
import { ProjectList as ProjectContextProvider } from '../../store/ProjectContext';
import style from '../../layout/global.module.css'
import ProjectHeadingAndButton from "./ProjectHeadingAndButton";

import ProjectListsDiv from "./ProjectListsDiv";

const DashBoard = () => {

    const { user } = useContext(AuthContext);
    const [showForm ,setShowForm] = useState(false);
    const[refreshed,setRefreshed] = useState(false);


    return (
<>
<div className={style.backgroundDiv}>
      <div className={styles.welcomeBackTxtDiv}> <h1 className={styles.welcomeBackTxt}>Welcome Back, Priyansh</h1></div>

       <StatContainer />
     

     <ProjectHeadingAndButton setShowForm={setShowForm} />

       {showForm && <CreateProjectForm setShowForm={setShowForm} user={user} setRefreshed={setRefreshed}/>}
       <ProjectListsDiv  /> 
     </div>
  </>
    );
}

export default DashBoard;