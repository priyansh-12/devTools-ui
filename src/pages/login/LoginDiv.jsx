import DescribeLog from "./DescribeLog";
import styles from "./login.module.css";
import SignUpPart from "./SignUpPart";

const LoginDiv = () => {
  return (
    <div className={styles.loginDiv}>
      <div className={styles.shell}>
        <DescribeLog />
        <SignUpPart />
      </div>
    </div>
  );
};

export default LoginDiv;
