import DevDeck from "../login/DevDeck";
import styles from "./signup.module.css";

// What happens after signing up, in the order the app actually works.
const STEPS = ["Create your account", "Create your first project", "Configure and run an API"];

const SignUpSteps = () => (
  <div className={styles.steps}>
    <DevDeck />
    <div className={styles.stepsIntro}>
      <h1 className={styles.stepsTitle}>Three quick steps</h1>
      <p className={styles.stepsSubtitle}>Then you're testing your APIs.</p>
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
