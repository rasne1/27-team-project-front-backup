import styles from "../css/LoginModal.module.css";
import spsLogo from "../image/SPS_logo.png";
import { useSignUpForm } from "./useSignUpForm.js";
import { SignUpForm } from "./SignUpForm.jsx";
import { userRole } from "../../../constant/userConstant.js";

export const SignUpView = () => {
  const formProps = useSignUpForm(userRole.USER);

  return (
    <div className={styles.signUpWrapper}>
      <div className={styles.signUpForm}>
        <div className={styles.signLogoSection}>
          <img src={spsLogo} alt="SPS Logo" className={styles.mainLogo} />
          <h1 className={styles.welcomeText}>환영합니다!</h1>
        </div>

        <SignUpForm styles={styles} formProps={formProps} />
      </div>
    </div>
  );
};
