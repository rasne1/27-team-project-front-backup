import style from "./css/adminSignUp.module.css";
import { userRole } from "../../constant/userConstant";
import { SignUpForm } from "./SignUpForm";
import { useSignUpForm } from "./useSignUpForm";

export const AdminSignUpMain = () => {
  const formProps = useSignUpForm(userRole.ADMIN);

  return (
    <div className={style.adminSignUpForm}>
      <h1>관리자 회원가입</h1>
      <SignUpForm formProps={formProps} />
    </div>
  );
};
