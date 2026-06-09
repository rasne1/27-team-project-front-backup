import styles from "./css/LoginModal.module.css";

import { fetchWrapper } from "./utils/fetchWrapper.js";
import { loginPageActions } from "../../toolkit/slices/loginPageSlice";
import { useDispatch } from "react-redux";
import { AuthLayout } from "./layout/AuthLayout";
import { useRef } from "react";
import { Input } from "../template/Input.jsx";
import { loginInfoActions } from "../../toolkit/slices/loginInfoSlice.js";

export const AdminLoginView = () => {
  const dispatch = useDispatch();

  const formAreaRef = useRef(null);

  const onClickSaveButton = async () => {
    const formData = new FormData(formAreaRef.current);
    const loginData = Object.fromEntries(formData.entries()); // Object.fromEntries 로 추출하면 백엔드의 @RequestBody랑 매핑

    try {
      const currentIp = window.location.hostname;
      const data = await fetchWrapper.post(
        `http://${currentIp}:8080/api/admin/login`,
        loginData,
      );

      console.log(
        "token payload =",
        JSON.parse(atob(data.token.split(".")[1])),
      );

      sessionStorage.setItem("accessToken", data.token);

      dispatch(loginInfoActions.setToken(data.token));
      dispatch(loginPageActions.closeModal());
    } catch (error) {
      alert(error.response.message);
    }
  };

  return (
    <AuthLayout title="관리자 로그인">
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
            관리자 로그인
          </button>
        </div>
      </form>
    </AuthLayout>
  );
};
