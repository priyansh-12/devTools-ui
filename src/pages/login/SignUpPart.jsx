import styles from "./login.module.css";
import SignInForm from "./SignInForm";

const SignUpPart=() =>{

    return(
        <div className={styles.signUpForm}>
            <h2>Sign In</h2>
        <SignInForm></SignInForm>
        <h3>New to this site ? <a href="/login">Sign Up</a></h3>
        </div>
    );

}
export default SignUpPart;