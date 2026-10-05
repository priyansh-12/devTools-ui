import styles from "./signupform.module.css";
import { useRef } from "react";

const SignInForm=() =>{
      const email = useRef(null);
  const password = useRef(null);

  const authenticateUser = async (e) => {
    e.preventDefault();

    console.log("Email:", email.current.value);
    console.log("Password:", password.current.value);

    const userData = fetch("http://localhost:8082/users/auhtenticate-user", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        },
        body: JSON.stringify({
            email: email.current.value,
            password: password.current.value,
        })})
  }
    return(
<form className={styles.signupForm}>

  <label className={styles.formLabel} htmlFor="Email"> Email  </label>
  <input  ref={email}  className={styles.formInput}  id="Email" placeholder="Enter email"   type="email" />

  <label className={styles.formLabel} htmlFor="password"> Password  </label>
  <input  ref={password}  className={styles.formInput}  id="password"    placeholder="Enter password" type="password"  />

  <button className={styles.signupButton} type="submit" onClick={authenticateUser}> Sign In  </button>
</form>


    );

}

export default SignInForm;