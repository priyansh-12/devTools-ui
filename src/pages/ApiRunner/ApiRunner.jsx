import { useContext, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { FaArrowLeft, FaFloppyDisk } from 'react-icons/fa6';
import { AuthContext } from '../../store/AuthContext';
import { ProjectList } from '../../store/ProjectContext';
import { useToast } from '../../components/Toast/toastContext';
import { apiUrl, readErrorMessage, NETWORK_ERROR_MESSAGE } from '../../api/client';
import ApiConfigForm from './ApiConfigForm';
import ApiConfigFormHeader from './ApiConfigFormHeader';
import ApiDetails from './ApiDetails';
import EndPointInput from './EndPointInput';
import { EMPTY_FORM, findProblem, fromHttpRequest, toHttpRequest } from './requestForm';
import { fetchConfiguredApis } from '../../api/httpRequests';
import styles from './ApiRunner.module.css';

const ApiRunner = () => {
  const [activeTab, setActiveTab] = useState(2);
  const isReadOnly = activeTab === 1;
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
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

  const saveApi = async () => {
    setTriedSave(true);
    const problem = findProblem(form, user);
    if (problem) {
      toast.error("Can't save the API yet", problem);
      return;
    }

    setSaving(true);
    try {
      const response = await fetch(apiUrl("/http-request"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(toHttpRequest(form, user, apiId)),
      });

      if (!response.ok) {
        toast.error("Unable to save the API", await readErrorMessage(response));
        return;
      }

      toast.success(
        isEditing ? "API updated" : "API saved",
        `"${form.requestName.trim()}" was ${isEditing ? "updated" : "saved"}.`
      );
      navigate("/apirunner");
    } catch (error) {
      console.error("Error saving the API:", error);
      toast.error("Unable to save the API", NETWORK_ERROR_MESSAGE);
    } finally {
      setSaving(false);
    }
  };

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
          <ApiConfigFormHeader setActiveTab={setActiveTab} activeTab={activeTab} />
          <button type="button" className="btn btn-primary" onClick={saveApi} disabled={saving || loadingApi}>
            <FaFloppyDisk />
            {saving ? "Saving…" : isEditing ? "Save changes" : "Save API"}
          </button>
        </div>
      </header>

      {loadingApi && <p className={styles.subtitle}>Loading the saved API…</p>}

      <div className={styles.col} style={loadingApi ? { display: "none" } : undefined}>
        <ApiDetails form={form} update={update} projects={projectLists} showErrors={triedSave} />
        <EndPointInput form={form} update={update} isReadOnly={isReadOnly} />
        <ApiConfigForm form={form} update={update} setForm={setForm} />
      </div>
    </div>
  );
};

export default ApiRunner;
