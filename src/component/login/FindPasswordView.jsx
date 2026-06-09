import styles from "./css/LoginModal.module.css";

import { loginPageActions } from "../../toolkit/slices/loginPageSlice";
import { useDispatch } from "react-redux";
import { AuthActionLink } from "./layout/AuthActionLink";
import { AuthLayout } from "./layout/AuthLayout";
import { useRef } from "react";
import { Input } from "../template/Input";
import { fetchWrapper } from "./utils/fetchWrapper";

export const FindPasswordView = () => {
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
      const response = await fetchWrapper.post(
        `http://${currentIp}:8080/api/user/findPassword`,
        findPasswordData,
      );

      dispatch(loginPageActions.changeView("FOUND_PWD"));

      if (response.success) {
        dispatch(loginPageActions.changeView("FOUND_PWD"));
      } else {
        alert(response.message || "가입된 정보가 없습니다.  ");
        dispatch(loginPageActions.changeView("NOT_FOUND_PWD"));
      }
    } catch (error) {
      alert(error.responsemessage);
      dispatch(loginPageActions.changeView("NOT_FOUND_PWD"));
    }
  };

  return (
    <AuthLayout title="비밀번호 찾기">
      <form ref={formAreaRef} onSubmit={(e) => e.preventDefault()}>
        <Input label="회사명" name="usrCompanyName" autocomplete="off" />
        <Input label="회원명" name="usrName" autocomplete="off" />
        <Input label="이메일" name="usrEmail" autocomplete="off" />
        <Input label="아이디" name="usrId" autocomplete="off" />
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
