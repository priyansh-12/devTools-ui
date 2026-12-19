import { useContext, useEffect, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { FaArrowLeft, FaFloppyDisk, FaPlay } from 'react-icons/fa6';
import { FiClock } from 'react-icons/fi';
import { AuthContext } from '../../store/AuthContext';
import { ProjectList } from '../../store/ProjectContext';
import { useToast } from '../../components/Toast/toastContext';
import { apiUrl, readErrorMessage, NETWORK_ERROR_MESSAGE } from '../../api/client';
import ApiConfigForm from './ApiConfigForm';
import ApiDetails from './ApiDetails';
import EndPointInput from './EndPointInput';
import { EMPTY_FORM, findProblem, fromHttpRequest, toHttpRequest } from './requestForm';
import { executeApi, fetchConfiguredApis, isRunning } from '../../api/httpRequests';
import styles from './ApiRunner.module.css';

const ApiRunner = () => {
  // /apirunner/new?project=3 (from the Dashboard) starts with that project picked.
  const [searchParams] = useSearchParams();
  const [form, setForm] = useState(() => ({ ...EMPTY_FORM, projectId: searchParams.get('project') ?? '' }));
  // What the page is doing right now: null, "saving" or "running".
  const [busy, setBusy] = useState(null);
  // True when the backend says this saved API is in the middle of a run.
  const [alreadyRunning, setAlreadyRunning] = useState(false);
  // Turns on the inline "required" messages after the first Save attempt.
  const [triedSave, setTriedSave] = useState(false);

  const { user } = useContext(AuthContext);
  const { showProjectList, projectLists } = useContext(ProjectList);
  const toast = useToast();
  const navigate = useNavigate();
  const { apiId } = useParams(); // set on /apirunner/:apiId (editing), empty on /apirunner/new
  const isEditing = Boolean(apiId);
  const [loadingApi, setLoadingApi] = useState(isEditing);

  // Editing: fill the form with the saved API.
  useEffect(() => {
    if (!apiId || !user) return;
    let cancelled = false;
    fetchConfiguredApis(user.id)
      .then((list) => {
        if (cancelled) return;
        const saved = list.find((item) => String(item.id ?? item.Id) === apiId);
        if (!saved) {
          toast.error("API not found", "It may have been deleted.");
          navigate("/apirunner", { replace: true });
          return;
        }
        setForm(fromHttpRequest(saved));
        setAlreadyRunning(isRunning(saved.status));
      })
      .catch((error) => {
        if (cancelled) return;
        console.error("Unable to load the API:", error);
        toast.error("Unable to load the API", error.fromBackend ? error.message : NETWORK_ERROR_MESSAGE);
      })
      .finally(() => {
        if (!cancelled) setLoadingApi(false);
      });
    return () => {
      cancelled = true;
    };
  }, [apiId, user, toast, navigate]);

  // The project picker needs the user's projects.
  useEffect(() => {
    if (!projectLists) showProjectList();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const update = (field, value) => setForm((current) => ({ ...current, [field]: value }));

  // Saves the form (create, or update when editing). Resolves to the saved API's id,
  // or null when it couldn't be saved (the reason is shown as a snackbar).
  const persist = async () => {
    setTriedSave(true);
    const problem = findProblem(form, user);
    if (problem) {
      toast.error("Can't save the API yet", problem);
      return null;
    }

    try {
      const response = await fetch(apiUrl("/http-request"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(toHttpRequest(form, user, apiId)),
      });

      if (!response.ok) {
        toast.error("Unable to save the API", await readErrorMessage(response));
        return null;
      }

      if (apiId) return apiId;
      // New API: the backend answers with the saved HttpRequest, which has its new id.
      const saved = await response.json().catch(() => null);
      const newId = saved?.id ?? saved?.Id;
      if (newId == null) {
        toast.error("Saved, but can't run it from here", "The backend didn't send back the new API's id.");
        return null;
      }
      return newId;
    } catch (error) {
      console.error("Error saving the API:", error);
      toast.error("Unable to save the API", NETWORK_ERROR_MESSAGE);
      return null;
    }
  };

  const saveApi = async () => {
    setBusy("saving");
    const id = await persist();
    setBusy(null);
    if (id == null) return;

    toast.success(
      isEditing ? "API updated" : "API saved",
      `"${form.requestName.trim()}" was ${isEditing ? "updated" : "saved"}.`
    );
    navigate("/apirunner");
  };

  // Run always saves first, so the run uses exactly what is on screen.
  const runApi = async () => {
    setBusy("running");
    const id = await persist();
    if (id == null) {
      setBusy(null);
      return;
    }
    try {
      await executeApi(id);
      toast.success("Run started", `"${form.requestName.trim()}" is running.`);
      navigate("/apirunner");
    } catch (error) {
      console.error("Error starting the run:", error);
      toast.error("Unable to run the API", error.fromBackend ? error.message : NETWORK_ERROR_MESSAGE);
      // A new API is saved by now even though the run failed: continue on its edit page.
      if (!apiId) navigate(`/apirunner/${id}`, { replace: true });
    } finally {
      setBusy(null);
    }
  };

  const disabled = busy !== null || loadingApi;

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <Link to="/apirunner" className={styles.back}>
            <FaArrowLeft /> All APIs
          </Link>
          <h1 className={styles.title}>API Runner</h1>
          <p className={styles.subtitle}>
            {isEditing ? "Edit a saved request, then fire it in bulk." : "Configure a request, then fire it in bulk."}
          </p>
        </div>
        <div className={styles.headerActions}>
          {isEditing && (
            <Link to={`/apirunner/${apiId}/history`} className={`btn btn-ghost ${styles.linkButton}`}>
              <FiClock />
              Run history
            </Link>
          )}
          {alreadyRunning ? (
            <span className={styles.runningChip} role="status">
              <span className={styles.pulse} aria-hidden="true" />
              Running…
            </span>
          ) : (
            <button type="button" className="btn btn-ghost" onClick={runApi} disabled={disabled}>
              <FaPlay />
              {busy === "running" ? "Starting…" : "Run"}
            </button>
          )}
          <button type="button" className="btn btn-primary" onClick={saveApi} disabled={disabled}>
            <FaFloppyDisk />
            {busy === "saving" ? "Saving…" : isEditing ? "Save changes" : "Save API"}
          </button>
        </div>
      </header>

      {loadingApi && <p className={styles.subtitle}>Loading the saved API…</p>}

      <div className={styles.col} style={loadingApi ? { display: "none" } : undefined}>
        <ApiDetails form={form} update={update} projects={projectLists} showErrors={triedSave} />
        <EndPointInput form={form} update={update} />
        <ApiConfigForm form={form} update={update} setForm={setForm} />
      </div>
    </div>
  );
};

export default ApiRunner;
