import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiCheck, FiCircle } from "react-icons/fi";
import { AuthContext } from "../../store/AuthContext";
import { displayName } from "../../store/displayName";
import { useToast } from "../../components/Toast/toastContext";
import { NETWORK_ERROR_MESSAGE } from "../../api/client";
import { authenticateUser, createUser } from "../../api/users";
import { PASSWORD_RULES, checkPassword, isEmail, isUserName } from "./passwordRules";
import fieldStyles from "../login/signupform.module.css";
import styles from "./signup.module.css";

const problemsOf = ({ fullName, userName, email, password }) => ({
  fullName: fullName.trim() ? null : "Enter your full name.",
  userName: !userName.trim()
    ? "Choose a username."
    : isUserName(userName)
      ? null
      : "3–30 characters: letters, numbers, dot, dash or underscore.",
  email: !email.trim() ? "Enter your email." : isEmail(email) ? null : "Enter a valid email, like you@company.com.",
  password: checkPassword(password).ok ? null : "Your password needs all four of the rules below.",
});

const SignUpForm = () => {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);
  const toast = useToast();
  const [form, setForm] = useState({ fullName: "", userName: "", email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [triedSubmit, setTriedSubmit] = useState(false); // show field errors only after the first try
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null); // message from the backend

  const strength = checkPassword(form.password);
  const problems = problemsOf(form);
  const shown = triedSubmit ? problems : {};

  const change = (key) => (event) => setForm((current) => ({ ...current, [key]: event.target.value }));

  const submit = async (event) => {
    event.preventDefault();
    setTriedSubmit(true);
    setError(null);
    const firstProblem = ["fullName", "userName", "email", "password"].find((key) => problems[key]);
    if (firstProblem) {
      document.getElementById(`signup-${firstProblem}`)?.focus();
      return;
    }

    const email = form.email.trim();
    setSubmitting(true);
    try {
      await createUser({
        userName: form.userName.trim(),
        email,
        password: form.password,
        fullName: form.fullName.trim(),
      });
    } catch (err) {
      setSubmitting(false);
      if (err.fromBackend) setError(err.message);
      else toast.error("Unable to create your account", NETWORK_ERROR_MESSAGE);
      return;
    }

    // Account created: sign in with the same details.
    try {
      const user = await authenticateUser({ email, password: form.password });
      login(user);
      const name = displayName(user);
      toast.success(`Welcome to DevDeck${name ? `, ${name}` : ""}!`, "Start by creating your first project.");
      navigate("/dashboard");
    } catch {
      toast.success("Account created", "Sign in with your new email and password.");
      navigate("/login");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className={styles.form} onSubmit={submit} noValidate>
      <div className={styles.twoCols}>
        <div>
          <label className={fieldStyles.fieldLabel} htmlFor="signup-fullName">Full name</label>
          <input
            id="signup-fullName"
            className={`input ${fieldStyles.bigInput} ${shown.fullName ? styles.invalid : ""}`}
            placeholder="Sam Rivera"
            autoComplete="name"
            value={form.fullName}
            onChange={change("fullName")}
            aria-invalid={Boolean(shown.fullName)}
            aria-describedby={shown.fullName ? "signup-fullName-error" : undefined}
          />
          {shown.fullName && <p id="signup-fullName-error" className={styles.fieldError}>{shown.fullName}</p>}
        </div>
        <div>
          <label className={fieldStyles.fieldLabel} htmlFor="signup-userName">Username</label>
          <input
            id="signup-userName"
            className={`input ${fieldStyles.bigInput} ${shown.userName ? styles.invalid : ""}`}
            placeholder="samrivera"
            autoComplete="username"
            autoCapitalize="none"
            spellCheck={false}
            value={form.userName}
            onChange={change("userName")}
            aria-invalid={Boolean(shown.userName)}
            aria-describedby={shown.userName ? "signup-userName-error" : undefined}
          />
          {shown.userName && <p id="signup-userName-error" className={styles.fieldError}>{shown.userName}</p>}
        </div>
      </div>

      <div>
        <label className={fieldStyles.fieldLabel} htmlFor="signup-email">Email</label>
        <input
          id="signup-email"
          type="email"
          className={`input ${fieldStyles.bigInput} ${shown.email ? styles.invalid : ""}`}
          placeholder="you@company.com"
          autoComplete="email"
          value={form.email}
          onChange={change("email")}
          aria-invalid={Boolean(shown.email)}
          aria-describedby={shown.email ? "signup-email-error" : undefined}
        />
        {shown.email && <p id="signup-email-error" className={styles.fieldError}>{shown.email}</p>}
      </div>

      <div>
        <label className={fieldStyles.fieldLabel} htmlFor="signup-password">Password</label>
        <div className={fieldStyles.passwordWrap}>
          <input
            id="signup-password"
            type={showPassword ? "text" : "password"}
            className={`input ${fieldStyles.bigInput} ${fieldStyles.passwordInput} ${shown.password ? styles.invalid : ""}`}
            placeholder="At least 8 characters"
            autoComplete="new-password"
            value={form.password}
            onChange={change("password")}
            aria-invalid={Boolean(shown.password)}
            aria-describedby="signup-password-rules"
          />
          <button
            type="button"
            className={fieldStyles.showButton}
            onClick={() => setShowPassword((value) => !value)}
            aria-pressed={showPassword}
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>

        <div className={styles.meter} data-score={strength.score}>
          <div className={styles.bars} aria-hidden="true">
            {PASSWORD_RULES.map((rule, index) => (
              <span key={rule.id} className={index < strength.score ? styles.barOn : undefined} />
            ))}
          </div>
          <span className={styles.meterLabel} aria-live="polite">{strength.label}</span>
        </div>

        <ul id="signup-password-rules" className={styles.rules}>
          {PASSWORD_RULES.map((rule) => {
            const met = strength.passed.includes(rule.id);
            return (
              <li key={rule.id} className={met ? styles.ruleMet : shown.password ? styles.ruleMissing : undefined}>
                {met ? <FiCheck aria-hidden="true" /> : <FiCircle aria-hidden="true" />}
                {rule.label}
                <span className="sr-only">{met ? " (done)" : " (not yet)"}</span>
              </li>
            );
          })}
        </ul>
      </div>

      {error && <p className={fieldStyles.errorText}>{error}</p>}

      <button className={`btn btn-primary btn-block ${fieldStyles.submit}`} type="submit" disabled={submitting}>
        {submitting ? "Creating your account…" : "Create account"}
      </button>
    </form>
  );
};

export default SignUpForm;
