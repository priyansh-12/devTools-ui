import { useRef } from 'react';
import styles from './form.module.css'

const CreateProjectForm = ({ setShowForm,user }) =>{

  const projectName  = useRef(null);
    const projectDescription  = useRef(null);

    const createProject = ()=>{
        console.log("Inside method create project :{} :{} :{} ",projectName.current.value,projectDescription.current.value,user.id);

        const projectCreateResponse = fetch("http://localhost:8082/projects/initiate-project",{
          
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        },
        body: JSON.stringify({
            projectName: projectName.current.value,
            description: projectDescription.current.value,
            user:user.id
        })
      
      }   );

      if(projectCreateResponse.ok || projectCreateResponse.status === 200){
        console.log("Project Created Successfully");
        setShowForm(false);
      }else{
        console.log("Project Creation Failed");
      }


    }

    return(
        <>
          <div className={styles.overlay}>
      <div className={styles.popup}>
        <h2 className={styles.formTitle}>Create Project</h2>

        <form className={styles.form}>
          <label
            className={styles.formLabel}
            htmlFor="ProjectName"
          >
            Project Name
          </label>

          <input
            className={styles.formInput}
            id="ProjectName"
            placeholder="Enter Project Name"
            type="text" ref={projectName}
          />

          <label
            className={styles.formLabel}
            htmlFor="description"
          >
            Description
          </label>

          <input
            className={styles.formInput}
            id="description"
            placeholder="Enter Description"
            type="text" ref={projectDescription}
          />

          <div className={styles.buttonGroup}>
            <button
              className={styles.closeButton}
              type="button"
              onClick={ createProject }
            >
              submit
            </button>
             <button
              className={styles.closeButton}
              type="button"
              onClick={ ()=>setShowForm(false) }
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
        </>
    );
}

export default CreateProjectForm;