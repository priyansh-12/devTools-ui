import { Link } from "react-router-dom";
import styles from "./login.module.css";
import SignInForm from "./SignInForm";

const SignUpPart = () => {
  return (
    <div className={styles.signUpForm}>
      <div>
        <h2 className={styles.formTitle}>Sign in</h2>
        <p className={styles.formSubtitle}>Welcome back! Enter your details to continue.</p>
      </div>
      <SignInForm />
      <p className={styles.switchText}>
        New to DevDeck? <Link to="/signup">Create an account</Link>
      </p>
    </div>
  );
};

export default SignUpPart;
