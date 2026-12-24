import DevDeck from "../login/DevDeck";
import styles from "./signup.module.css";

// Sign-up steps. Only step 1 exists today; verifying the account comes later.
const STEPS = ["Create your account", "Verify account"];

const SignUpSteps = () => (
  <div className={styles.steps}>
    <DevDeck />
    <div className={styles.stepsIntro}>
      <h1 className={styles.stepsTitle}>Two quick steps</h1>
      <p className={styles.stepsSubtitle}>Then you're ready to test your APIs.</p>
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
