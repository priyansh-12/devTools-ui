import { useContext, useRef } from 'react';
import { ProjectList } from '../../store/ProjectContext';
import styles from './form.module.css';
import { useNavigate } from "react-router-dom";

const CreateProjectForm = ({ setShowForm,user }) =>{
  const { getData } = useContext(ProjectList);

  const projectName  = useRef(null);
    const projectDescription  = useRef(null);
const navigate = useNavigate();

const createProject = async (e) => {
    e.preventDefault();

    try {
        console.log(
            "Inside method create project:",
            projectName.current.value,
            projectDescription.current.value,
            user.id
        );

        const projectCreateResponse = await fetch(
            "http://localhost:8082/projects/initiate-project",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    projectName: projectName.current.value,
                    description: projectDescription.current.value,
                    user: user.id,
                }),
            }
        );

        console.log("Response received:", projectCreateResponse);

        // Read the response body
        const responseData = await projectCreateResponse.text();

        console.log("Response Data:", responseData);

        if (projectCreateResponse.ok && responseData.trim() === "Success") {
            console.log("Project Created Successfully");
            setShowForm(false);
            await getData();
            console.log("now going to Dashboard");
            navigate("/dashboard");
        } else {
            console.log("Project Creation Failed:", responseData);
        }
    } catch (error) {
        console.error("Error creating project:", error);
    }
};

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