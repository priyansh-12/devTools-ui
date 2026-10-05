import DescribeLog from "./describeLog";

import styles from "./login.module.css";
import SignUpPart from "./SignUpPart";

const LoginDiv =() =>{


    return (
        <div className={styles.loginDiv}>
            <DescribeLog></DescribeLog>
            <SignUpPart></SignUpPart>

        </div>
    );
}

export default LoginDiv;