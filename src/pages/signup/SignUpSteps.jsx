import DevDeck from "../login/DevDeck";
import styles from "./signup.module.css";

// Sign-up steps. Only step 1 exists today; verify and workspace come later.
const STEPS = ["Create your account", "Verify account", "Create workspace"];

const SignUpSteps = () => (
  <div className={styles.steps}>
    <DevDeck />
    <div className={styles.stepsIntro}>
      <h1 className={styles.stepsTitle}>Three quick steps</h1>
      <p className={styles.stepsSubtitle}>Then you're in your workspace.</p>
    </div>
    <ol className={styles.stepList}>
      {STEPS.map((step, index) => (
        <li key={step} className={index === 0 ? styles.stepOn : undefined} aria-current={index === 0 ? "step" : undefined}>
          <span className={styles.stepNo}>{index + 1}</span>
          {step}
        </li>
      ))}
    </ol>
    <p className={styles.stepsFooter}>Free for solo developers. Your data stays in your account.</p>
  </div>
);

export default SignUpSteps;
