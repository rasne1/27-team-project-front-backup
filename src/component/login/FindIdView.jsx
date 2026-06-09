import styles from "./css/LoginModal.module.css";

import { loginPageActions } from "../../toolkit/slices/loginPageSlice";
import { useDispatch } from "react-redux";
import { AuthActionLink } from "./layout/AuthActionLink";
import { AuthLayout } from "./layout/AuthLayout";
import { useRef } from "react";
import { Input } from "../template/Input";
import { fetchWrapper } from "./utils/fetchWrapper";

export const FindIdView = () => {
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
    const findIdData = Object.fromEntries(formData.entries());

    try {
      const currentIp = window.location.hostname;
      const response = await fetchWrapper.post(
        `http://${currentIp}:8080/api/user/findId`,
        findIdData,
      );

      if (!response.ok) {
        dispatch(loginPageActions.changeView("NOT_FOUND_USER"));
        return;
      }

      const data = await response.json();

      if (data.success) {
        dispatch(
          loginPageActions.changeViewWithData({
            view: "FOUND_ID",
            message: data.message,
            data: data.maskedId,
          }),
        );
      } else {
        dispatch(
          loginPageActions.changeViewWithData({
            view: "NOT_FOUND_USER",
            message: data.message,
            data: data.maskedId,
          }),
        );
      }
    } catch (error) {
      alert(error.response.message);
    }
  };

  return (
    <AuthLayout title="아이디 찾기">
      <form ref={formAreaRef} onSubmit={(e) => e.preventDefault()}>
        <Input label="회사명" name="usrCompanyName" autocomplete="off" />
        <Input label="회원명" name="usrName" autocomplete="off" />
        <Input label="이메일" name="usrEmail" autocomplete="off" />
        <div className={styles.buttonRow}>
          <button className={styles.loginBtn} onClick={onClickSubmitButton}>
            아이디 찾기
          </button>
        </div>
      </form>

      <div className={styles.findLinks}>
        <AuthActionLink
          text="비밀번호 찾기"
          onClick={() => dispatch(loginPageActions.changeView("FIND_PW"))}
        />
      </div>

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
