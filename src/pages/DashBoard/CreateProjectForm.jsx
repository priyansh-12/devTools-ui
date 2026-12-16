import { useContext, useRef } from 'react';
import { ProjectList } from '../../store/ProjectContext';
import { apiUrl } from '../../api/client';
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
            apiUrl("/projects/initiate-project"),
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

    return (
      <div className={styles.overlay} onClick={() => setShowForm(false)}>
        <div className={styles.popup} onClick={(e) => e.stopPropagation()}>
          <h2 className={styles.formTitle}>Create Project</h2>
          <p className={styles.formSubtitle}>Group your API runs and ER diagrams together.</p>

          <form className={styles.form} onSubmit={createProject}>
            <div>
              <label className="label" htmlFor="ProjectName">Project Name</label>
              <input
                className="input"
                id="ProjectName"
                placeholder="e.g. Shop API"
                type="text"
                ref={projectName}
                autoFocus
              />
            </div>

            <div>
              <label className="label" htmlFor="description">Description</label>
              <input
                className="input"
                id="description"
                placeholder="What is this project about?"
                type="text"
                ref={projectDescription}
              />
            </div>

            <div className={styles.buttonGroup}>
              <button className="btn btn-ghost" type="button" onClick={() => setShowForm(false)}>
                Cancel
              </button>
              <button className="btn btn-primary" type="submit">
                Create Project
              </button>
            </div>
          </form>
        </div>
      </div>
    );
}

export default CreateProjectForm;
