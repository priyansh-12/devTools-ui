import { Link } from 'react-router-dom';
import style from './RequestConfig.module.css';

const ApiDetails = ({ form, update, projects, showErrors }) => {
  const nameMissing = showErrors && !form.requestName.trim();
  const projectMissing = showErrors && !form.projectId;
  const noProjects = Array.isArray(projects) && projects.length === 0;

  return (
    <div className={`card ${style.details}`}>
      <div>
        <label className={style.lab} htmlFor="api-name">
          API name <span className={style.required} aria-hidden="true">*</span>
        </label>
        <input
          id="api-name"
          className={`input ${nameMissing ? style.invalid : ""}`}
          required
          aria-invalid={nameMissing}
          aria-describedby={nameMissing ? "api-name-error" : undefined}
          placeholder="e.g. Create order"
          value={form.requestName}
          onChange={(e) => update("requestName", e.target.value)}
        />
        {nameMissing && <p id="api-name-error" className={style.error}>Give the API a name.</p>}
      </div>
      <div>
        <label className={style.lab} htmlFor="api-project">
          Project <span className={style.required} aria-hidden="true">*</span>
        </label>
        <select
          id="api-project"
          className={`input ${projectMissing ? style.invalid : ""}`}
          required
          aria-invalid={projectMissing}
          aria-describedby={projectMissing || noProjects ? "api-project-error" : undefined}
          value={form.projectId}
          onChange={(e) => update("projectId", e.target.value)}
        >
          <option value="" disabled>
            {!projects ? "Loading projects…" : noProjects ? "No projects yet" : "Select a project"}
          </option>
          {(projects ?? []).map((project, index) => (
            // A project without an id can't be linked; findProblem() explains why.
            <option key={project.id ?? `missing-${index}`} value={project.id ?? `missing-${index}`}>
              {project.projectName}
            </option>
          ))}
        </select>
        {noProjects ? (
          <p id="api-project-error" className={style.error}>
            Every API belongs to a project. <Link to="/dashboard">Create a project</Link> first.
          </p>
        ) : (
          projectMissing && (
            <p id="api-project-error" className={style.error}>Select the project this API belongs to.</p>
          )
        )}
      </div>
    </div>
  );
};

export default ApiDetails;
