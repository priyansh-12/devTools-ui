import { useNavigate } from "react-router-dom";
import styles from "./signupform.module.css";
import { useRef, useState } from "react";
import { useContext } from "react";
import { AuthContext } from "../../store/AuthContext.jsx";
import { apiUrl } from "../../api/client";

const SignInForm=() =>{
      const email = useRef(null);
  const password = useRef(null);
  const navigate = useNavigate();
    const { login } = useContext(AuthContext);
    const [error, setError] = useState(false);

  const authenticateUser = async (e) => {
    e.preventDefault();
    setError(false);

    console.log("Email:", email.current.value);

       fetch(apiUrl("/users/authenticate-user"), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        },
        body: JSON.stringify({
            email: email.current.value,
            password: password.current.value,
        })}) .then(async (response) => {
    if (!response.ok) {
      setError(true);
      throw new Error("Failed to fetch data");
    }

      const userData = await response.json();
    console.log("User Data:", userData);
      // Store the user data in AuthContext
      login(userData);

    navigate("/dashboard");
  }).catch((err) => {
    console.error("Sign in failed:", err);
    setError(true);
  });

            


  }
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

      {error && <p className={styles.errorText}>Invalid email or password.</p>}

      <button className="btn btn-primary btn-block" type="submit">Sign in</button>
    </form>
  );
};

export default SignInForm;