import { useNavigate } from "react-router-dom";
import styles from "./signupform.module.css";
import { useRef, useState } from "react";
import { useContext } from "react";
import { AuthContext } from "../../store/AuthContext.jsx";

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

       const userData = fetch("http://localhost:8082/users/authenticate-user", {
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
    return(
<form className={styles.signupForm}>

  <label className={styles.formLabel} htmlFor="Email"> Email  </label>
  <input  ref={email}  className={styles.formInput}  id="Email" placeholder="Enter email"   type="email" />
  {error && <h5 className={styles.errorText}>Invalid Email or Password</h5>}  

  <label className={styles.formLabel} htmlFor="password"> Password  </label>
  <input  ref={password}  className={styles.formInput}  id="password"    placeholder="Enter password" type="password"  />

  <button className={styles.signupButton} type="submit" onClick={authenticateUser}> Sign In  </button>
</form>


    );

}

const userDataObject={
    name:"John Doe",
    email:"john.doe@example.com"

}

export default SignInForm;