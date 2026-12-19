import { Link } from "react-router-dom";
import { FiCheck } from "react-icons/fi";
import DummyTag from "../../components/DummyTag/DummyTag";
import { DUMMY_RECENT_RUNS } from "../../dummy/dashboardDummy";
import styles from "./dashboard.module.css";

// Steps 1 and 2 are real. Step 3 uses the dummy recent runs until run history exists.
const GettingStarted = ({ hasProject, hasApi, onCreateProject }) => {
  const hasRun = DUMMY_RECENT_RUNS.runs.length > 0;
  const steps = [
    { label: "Create a project", done: hasProject, action: <button type="button" className={styles.stepAction} onClick={onCreateProject}>Create</button> },
    { label: "Configure an API", done: hasApi, action: <Link to="/apirunner/new" className={styles.stepAction}>Configure</Link> },
    { label: "Run it", done: hasRun, dummy: true, action: <Link to="/apirunner" className={styles.stepAction}>Run</Link> },
  ];
  const doneCount = steps.filter((step) => step.done).length;

  return (
    <section className={`card ${styles.sideCard}`}>
      <div className={styles.sideHeader}>
        <h2 className={styles.sectionTitle}>Getting started</h2>
        <span className={styles.muted}>{doneCount} of {steps.length} done</span>
      </div>
      <div className={styles.track} aria-hidden="true">
        <div className={`${styles.fill} ${styles.good}`} style={{ width: `${(doneCount / steps.length) * 100}%` }} />
      </div>
      <ol className={styles.steps}>
        {steps.map((step) => (
          <li key={step.label} className={step.done ? styles.stepDone : undefined}>
            <span className={styles.stepMark} aria-hidden="true">{step.done && <FiCheck />}</span>
            <span className={styles.stepLabel}>
              {step.label}
              <span className="sr-only">{step.done ? " (done)" : " (to do)"}</span>
              {step.dummy && <DummyTag api={DUMMY_RECENT_RUNS.api} />}
            </span>
            {!step.done && step.action}
          </li>
        ))}
      </ol>
    </section>
  );
};

export default GettingStarted;
