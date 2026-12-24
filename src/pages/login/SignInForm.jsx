import { useNavigate } from "react-router-dom";
import styles from "./signupform.module.css";
import { useContext, useRef, useState } from "react";
import { AuthContext } from "../../store/AuthContext.jsx";
import { displayName } from "../../store/displayName";
import { apiUrl, readErrorMessage, NETWORK_ERROR_MESSAGE } from "../../api/client";
import { useToast } from "../../components/Toast/toastContext";

const SignInForm = () => {
  const email = useRef(null);
  const password = useRef(null);
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);
  const toast = useToast();
  // Message shown under the form when the backend rejects the credentials.
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // No reset flow on the backend yet.
  const forgotPassword = () =>
    toast.info("Password reset isn't available yet", "Ask your admin to reset it for now.");

  const authenticateUser = async (e) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const response = await fetch(apiUrl("/users/authenticate-user"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.current.value,
          password: password.current.value,
        }),
      });

      if (!response.ok) {
        // e.g. BusinessException -> 500 {"exceptionMessage": "User not Available"}
        const message = await readErrorMessage(response);
        setError(`Invalid email or password (${message}).`);
        return;
      }

      const userData = await response.json();
      login(userData);
      const name = displayName(userData);
      toast.success(`Welcome back${name ? `, ${name}` : ""}!`);
      navigate("/dashboard");
    } catch (err) {
      console.error("Sign in failed:", err);
      toast.error("Unable to sign in", NETWORK_ERROR_MESSAGE);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className={styles.signupForm} onSubmit={authenticateUser}>
      <div>
        <label className={styles.fieldLabel} htmlFor="Email">Email</label>
        <input
          ref={email}
          className={`input ${styles.bigInput}`}
          id="Email"
          placeholder="you@company.com"
          type="email"
          autoComplete="email"
        />
      </div>

      <div>
        <div className={styles.labelRow}>
          <label className={styles.fieldLabel} htmlFor="password">Password</label>
          <button type="button" className={styles.forgot} onClick={forgotPassword}>
            Forgot password?
          </button>
        </div>
        <div className={styles.passwordWrap}>
          <input
            ref={password}
            className={`input ${styles.bigInput} ${styles.passwordInput}`}
            id="password"
            placeholder="Enter your password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
          />
          <button
            type="button"
            className={styles.showButton}
            onClick={() => setShowPassword((value) => !value)}
            aria-pressed={showPassword}
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>
      </div>

      {error && <p className={styles.errorText}>{error}</p>}

      <button className={`btn btn-primary btn-block ${styles.submit}`} type="submit" disabled={submitting}>
        {submitting ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
};

export default SignInForm;