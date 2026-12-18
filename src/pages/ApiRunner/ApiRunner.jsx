import { useContext, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaFloppyDisk } from 'react-icons/fa6';
import { AuthContext } from '../../store/AuthContext';
import { ProjectList } from '../../store/ProjectContext';
import { useToast } from '../../components/Toast/toastContext';
import { apiUrl, readErrorMessage, NETWORK_ERROR_MESSAGE } from '../../api/client';
import ApiConfigForm from './ApiConfigForm';
import ApiConfigFormHeader from './ApiConfigFormHeader';
import ApiDetails from './ApiDetails';
import EndPointInput from './EndPointInput';
import { EMPTY_FORM, findProblem, toHttpRequest } from './requestForm';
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
        body: JSON.stringify(toHttpRequest(form, user)),
      });

      if (!response.ok) {
        toast.error("Unable to save the API", await readErrorMessage(response));
        return;
      }

      toast.success("API saved", `"${form.requestName.trim()}" was saved.`);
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
          <p className={styles.subtitle}>Configure a request, then fire it in bulk.</p>
        </div>
        <div className={styles.headerActions}>
          <ApiConfigFormHeader setActiveTab={setActiveTab} activeTab={activeTab} />
          <button type="button" className="btn btn-primary" onClick={saveApi} disabled={saving}>
            <FaFloppyDisk />
            {saving ? "Saving…" : "Save API"}
          </button>
        </div>
      </header>

      <div className={styles.col}>
        <ApiDetails form={form} update={update} projects={projectLists} showErrors={triedSave} />
        <EndPointInput form={form} update={update} isReadOnly={isReadOnly} />
        <ApiConfigForm form={form} update={update} setForm={setForm} />
      </div>
    </div>
  );
};

export default ApiRunner;
