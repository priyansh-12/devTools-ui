import { Link } from "react-router-dom";
import loginStyles from "../login/login.module.css";
import SignUpSteps from "./SignUpSteps";
import SignUpForm from "./SignUpForm";
import styles from "./signup.module.css";

// /signup: create an account, then sign in straight away.
const SignUpPage = () => (
  <div className={loginStyles.loginDiv}>
    <div className={`${loginStyles.shell} ${styles.shell}`}>
      <SignUpSteps />
      <div className={styles.formSide}>
        <div>
          <h2 className={loginStyles.formTitle}>Create your account</h2>
          <p className={loginStyles.formSubtitle}>Free for solo developers. No card needed.</p>
        </div>
        <SignUpForm />
        <p className={loginStyles.switchText}>
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </div>
    </div>
  </div>
);

export default SignUpPage;
