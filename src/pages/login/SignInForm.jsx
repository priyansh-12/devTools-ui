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
        <label className="label" htmlFor="Email">Email</label>
        <input ref={email} className="input" id="Email" placeholder="you@example.com" type="email" />
      </div>

      <div>
        <label className="label" htmlFor="password">Password</label>
        <input ref={password} className="input" id="password" placeholder="Enter your password" type="password" />
      </div>

      {error && <p className={styles.errorText}>{error}</p>}

      <button className="btn btn-primary btn-block" type="submit" disabled={submitting}>
        {submitting ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
};

export default SignInForm;