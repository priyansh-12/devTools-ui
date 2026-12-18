import style from './RequestConfig.module.css';

const ApiDetails = ({ form, update, projects }) => {
  return (
    <div className={`card ${style.details}`}>
      <div>
        <label className={style.lab} htmlFor="api-name">API name</label>
        <input
          id="api-name"
          className="input"
          placeholder="e.g. Create order"
          value={form.requestName}
          onChange={(e) => update("requestName", e.target.value)}
        />
      </div>
      <div>
        <label className={style.lab} htmlFor="api-project">Project</label>
        <select
          id="api-project"
          className="input"
          value={form.projectId}
          onChange={(e) => update("projectId", e.target.value)}
        >
          <option value="">{projects ? "Select a project" : "Loading projects…"}</option>
          {(projects ?? []).map((project, index) => (
            // A project without an id can't be linked; findProblem() explains why.
            <option key={project.id ?? `missing-${index}`} value={project.id ?? `missing-${index}`}>
              {project.projectName}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default ApiDetails;
