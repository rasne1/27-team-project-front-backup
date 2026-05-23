import styles from "./css/LoginModal.module.css";

import { loginPageActions } from "../../toolkit/slices/loginPageSlice";
import { useDispatch } from "react-redux";
import { AuthActionLink } from "./layout/AuthActionLink";
import { AuthInput } from "./layout/AuthInput";
import { AuthLayout } from "./layout/AuthLayout";
import { useRef } from "react";

export const AdminFindPasswordView = () => {
  const dispatch = useDispatch();

  const formAreaRef = useRef(null);

  const handleClose = () => {
    dispatch(loginPageActions.closeModal());
  };

  const handleChangeView = (view) => {
    dispatch(loginPageActions.changeView(view));
  };

  const onClickSubmitButton = async () => {
    const formData = new FormData(formAreaRef.current);
    const findPasswordData = Object.fromEntries(formData.entries());

    try {
      const currentIp = window.location.hostname;
      const response = await fetch(
        `http://${currentIp}:8080/api/user/findPassword`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(findPasswordData),
        },
      );

      if (!response.ok) {
        dispatch(loginPageActions.changeView("NOT_FOUND_USER"));
        return;
      }

      const data = await response.json();

      if (data.success) {
        dispatch(loginPageActions.changeView("FOUND_PWD"));
      } else {
        dispatch(dispatch(loginPageActions.changeView("NOT_FOUND_USER")));
      }
    } catch (error) {
      console.error("비밀번호 찾기 실패:", error.message);
    }
  };

  return (
    <AuthLayout title="비밀번호 찾기">
      <form ref={formAreaRef} onSubmit={(e) => e.preventDefault()}>
        <AuthInput label="회사명" name="usrCompanyName" />
        <AuthInput label="회원명" name="usrName" />
        <AuthInput label="이메일" name="usrEmail" />
        <AuthInput label="아이디" name="usrId" />
        <div className={styles.buttonRow}>
          <button className={styles.loginBtn} onClick={onClickSubmitButton}>
            비밀번호 찾기
          </button>
        </div>
      </form>

      <AuthActionLink
        isFullText
        linkText="로그인 하러 가기"
        onClick={() => handleChangeView("LOGIN")}
      />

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
