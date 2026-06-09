import styles from "./css/LoginModal.module.css";

import { fetchWrapper } from "./utils/fetchWrapper.js";
import { loginPageActions } from "../../toolkit/slices/loginPageSlice";
import { useDispatch } from "react-redux";
import { AuthActionLink } from "./layout/AuthActionLink";
import { AuthLayout } from "./layout/AuthLayout";
import { useRef } from "react";
import { Input } from "../template/Input.jsx";
import { loginInfoActions } from "../../toolkit/slices/loginInfoSlice.js";
import { useNavigate } from "react-router-dom";

export const LoginView = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleClose = () => {
    dispatch(loginPageActions.closeModal());
  };

  const handleChangeView = (view) => {
    dispatch(loginPageActions.changeView(view));
  };

  const formAreaRef = useRef(null);

  const onClickSaveButton = async () => {
    const formData = new FormData(formAreaRef.current);
    const loginData = Object.fromEntries(formData.entries()); // Object.fromEntries 로 추출하면 백엔드의 @RequestBody랑 매핑

    try {
      const currentIp = window.location.hostname;
      const data = await fetchWrapper.post(
        `http://${currentIp}:8080/api/user/login`,
        loginData,
      );
      sessionStorage.setItem("accessToken", data.token);
      dispatch(loginInfoActions.setToken(data.token));
      dispatch(loginPageActions.closeModal());

      if (data.isPasswordReset === "Y") {
        alert("비밀번호 변경이 필요합니다.");
        navigate("/my-page?forcePassword=Y", { replace: true });
        return;
      }

      dispatch(loginInfoActions.setToken(data.token));
      dispatch(loginPageActions.closeModal());
    } catch (error) {
      alert(error.response.message);
    }
  };

  return (
    <AuthLayout title="로그인">
      <form ref={formAreaRef} onSubmit={(e) => e.preventDefault()}>
        <Input label="아이디" name="usrId" autocomplete="off" />
        <Input
          label="비밀번호"
          name="usrPassword"
          type="password"
          autocomplete="off"
        />
        <div className={styles.buttonRow}>
          <button className={styles.loginBtn} onClick={onClickSaveButton}>
            로그인
          </button>
        </div>
      </form>

      <div className={styles.findLinks}>
        <AuthActionLink
          text="아이디 찾기"
          onClick={() => handleChangeView("FIND_ID")}
        />
        <AuthActionLink
          text="비밀번호 찾기"
          onClick={() => handleChangeView("FIND_PW")}
        />
      </div>

      <AuthActionLink
        isFullText
        text="아직 회원이 아니신가요?"
        linkText="회원가입"
        to="/sign-up"
        onClick={handleClose}
      />
    </AuthLayout>
  );
};
