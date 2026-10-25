import { useContext, useEffect, useState } from 'react';
import styles from './apiRunnerForm.module.css';
import PayloadJson from './PayloadJson';
import { ProjectList } from '../../store/ProjectContext';



const ApiRunnerForm = () =>{

      const [httpType, setHttpType] = useState("POST");

  const { showProjectList, projectList,getData } = useContext(ProjectList);

  useEffect(() => {
    getData();
  }, []);

    return(
        <div className={styles.apiFormDiv}>

         <form action="">
        
        <select id="httpType" name="httpType" className={styles.httpTypeBox} 
        value={httpType}
        onChange={(e) => setHttpType(e.target.value)}
        >
            <option value="POST" defaultChecked className={styles.httpTypeOption} >POST</option>
            <option value="GET" className={styles.httpTypeOption} >GET</option>
           
        </select>

        <input type="text" placeholder='Enter the Url for the API' className={styles.urlInputBox} />

        <select id="projectName" name="projectName" className={styles.httpTypeBox} 
        
        >
        {projectList?.length > 0 ? (
  projectList.map((project) => (
    <option
      key={project.projectName}
      value={project.projectName}
      className={styles.httpTypeOption}
    >
      {project.projectName}
    </option>
  ))
) : (
  <option value="" disabled>
    No projects available
  </option>
)}


        </select>
     

<div className={styles.inputContainer}>
  <div className={styles.inputGroup}>
    <label className={styles.label}>Total requests</label>
    <input type="text" placeholder="Total Request" />
  </div>

  <div className={styles.inputGroup}>
    <label className={styles.label}>Concurrency</label>
    <input type="text" placeholder="Concurrency" />
  </div>
</div>


{httpType === "POST" && (
    <PayloadJson />
)}

         </form>




        </div>
    );
}

export default ApiRunnerForm;