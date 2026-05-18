import styles from "./css/LoginModal.module.css";
import spsLogo from "./image/SPS_logo.png";
import { AuthInput } from "./layout/AuthInput";
import { useRef } from "react";
import { userRegistFetch } from "../../https/user/userFetch.js";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { loginPageActions } from "../../toolkit/slices/loginPageSlice.js";

export const SignUpView = () => {
  const navigate = useNavigate();

  const idRef = useRef();
  const emailRef = useRef();
  const nameRef = useRef();
  const passwordRef = useRef();
  const confirmPasswordRef = useRef();
  const companyNameRef = useRef();
  const fileRef = useRef();
  const envRoleId = "EV-20260513-000001";

  const dispatch = useDispatch();

  const onClickRegistHandler = async (e) => {
    const fetchResult = await userRegistFetch(
      idRef.current.value,
      emailRef.current.value,
      nameRef.current.value,
      passwordRef.current.value,
      companyNameRef.current.value,
      fileRef.current.files,
      envRoleId,
    );
    console.log("register fetchResult: ", fetchResult);
    alert(fetchResult.message);
    if (!fetchResult.error) {
      navigate("/");

      e.preventDefault();
      dispatch(loginPageActions.openModal());
    }
  };

  return (
    <>
      <div className={styles.signUpWrapper}>
        <div className={styles.signUpForm}>
          <div className={styles.signLogoSection}>
            <img src={spsLogo} alt="SPS Logo" className={styles.mainLogo} />
            <h1 className={styles.welcomeText}>환영합니다!</h1>
          </div>

          <div className={styles.signFormSection}>
            <h2 className={styles.title}>회원가입</h2>

            <AuthInput label="아이디" ref={idRef} />
            <AuthInput label="이메일" type="email" ref={emailRef} />
            <AuthInput label="이름" ref={nameRef} />
            <AuthInput label="비밀번호" type="password" ref={passwordRef} />
            <AuthInput
              label="비밀번호 확인"
              type="password"
              ref={confirmPasswordRef}
            />
            <AuthInput label="회사명" ref={companyNameRef} />
            <AuthInput label="프로필 사진" type="file" ref={fileRef} />

            <div className={styles.buttonRow}>
              <button
                className={styles.signUpBtn}
                onClick={onClickRegistHandler}
              >
                회원가입
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
