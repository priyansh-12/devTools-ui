import { useContext, useRef, useState } from 'react';
import { ProjectList } from '../../store/ProjectContext';
import { apiUrl, readErrorMessage, NETWORK_ERROR_MESSAGE } from '../../api/client';
import { useToast } from '../../components/Toast/toastContext';
import styles from './form.module.css';

const CreateProjectForm = ({ setShowForm, user }) => {
  const { getData } = useContext(ProjectList);
  const toast = useToast();
  const [submitting, setSubmitting] = useState(false);

  const projectName = useRef(null);
  const projectDescription = useRef(null);

  const createProject = async (e) => {
    e.preventDefault();
    const name = projectName.current.value.trim();

    setSubmitting(true);
    try {
      const response = await fetch(apiUrl("/projects/initiate-project"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          projectName: name,
          description: projectDescription.current.value.trim(),
          user: user?.id,
        }),
      });

      if (!response.ok) {
        // e.g. BusinessException -> 500 {"exceptionMessage": "User Not Available"}
        toast.error("Unable to save the project", await readErrorMessage(response));
        return;
      }

      // The backend answers 200 "Success" on success, or 200 with the error text otherwise.
      const responseText = (await response.text()).trim();
      if (responseText !== "Success") {
        toast.error("Unable to save the project", responseText || "The server didn't confirm the save.");
        return;
      }

      toast.success("Project created", name ? `"${name}" was added to your projects.` : undefined);
      setShowForm(false);
      await getData();
    } catch (error) {
      console.error("Error creating project:", error);
      toast.error("Unable to save the project", NETWORK_ERROR_MESSAGE);
    } finally {
      setSubmitting(false);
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
              <button className="btn btn-primary" type="submit" disabled={submitting}>
                {submitting ? "Creating…" : "Create Project"}
              </button>
            </div>
          </form>
        </div>
      </div>
    );
}

export default CreateProjectForm;
