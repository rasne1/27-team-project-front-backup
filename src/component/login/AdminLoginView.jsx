import styles from "./css/LoginModal.module.css";

import { fetchWrapper } from "./utils/fetchWrapper.js";
import { loginPageActions } from "../../toolkit/slices/loginPageSlice";
import { useDispatch } from "react-redux";
import { AuthLayout } from "./layout/AuthLayout";
import { AuthInput } from "./layout/AuthInput";
import { useEffect, useRef, useState } from "react";

export const AdminLoginView = () => {
  const dispatch = useDispatch();

  const formAreaRef = useRef(null);

  const [isIpValid, setIsIpValid] = useState(false);

  useEffect(() => {
    const checkAdminIp = async () => {
      try {
        const currentIp = window.location.hostname;

        const response = await fetch(
          `http://${currentIp}:8080/api/admin/checkIp`,
        );

        const result = await response.json();

        if (result.isAllowed) {
          setIsIpValid(true);
        } else {
          dispatch(loginPageActions.changeView("ADMIN_IP_ACCESS_FAIL"));
        }
      } catch (error) {
        alert("IP 검증을 할 수 없습니다.", error.message);
        dispatch(loginPageActions.changeView("NOT_FOUND_USER"));
      }
    };

    checkAdminIp();
  }, [dispatch]);

  const onClickSaveButton = async () => {
    const formData = new FormData(formAreaRef.current);
    const loginData = Object.fromEntries(formData.entries()); // Object.fromEntries 로 추출하면 백엔드의 @RequestBody랑 매핑

    try {
      const currentIp = window.location.hostname;
      const data = await fetchWrapper.post(
        `http://${currentIp}:8080/api/admin/login`,
        loginData,
      );
      sessionStorage.setItem("accessToken", data.token);

      alert("로그인 성공!");
      dispatch(loginPageActions.closeModal());
    } catch (error) {
      console.error("로그인 실패:", error.message);
    }
  };

  if (!isIpValid) {
    return <></>;
  }

  return (
    <AuthLayout title="관리자 로그인">
      <form ref={formAreaRef} onSubmit={(e) => e.preventDefault()}>
        <AuthInput label="아이디" name="usrId" />
        <AuthInput label="비밀번호" name="usrPassword" type="password" />
        <div className={styles.buttonRow}>
          <button className={styles.loginBtn} onClick={onClickSaveButton}>
            관리자 로그인
          </button>
        </div>
      </form>
    </AuthLayout>
  );
};
