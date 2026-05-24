import styles from "./css/LoginModal.module.css";

import { loginPageActions } from "../../toolkit/slices/loginPageSlice";
import { useDispatch, useSelector } from "react-redux";
import { AuthActionLink } from "./layout/AuthActionLink";
import { AuthLayout } from "./layout/AuthLayout";

export const FoundIdView = () => {
  const dispatch = useDispatch();

  const maskedId = useSelector((state) => state.login.tempData);

  const handleClose = () => {
    dispatch(loginPageActions.closeModal());
  };

  const handleChangeView = (view) => {
    dispatch(loginPageActions.changeView(view));
  };

  return (
    <AuthLayout title="아이디 찾기">
      <div className={styles.idResultWrapper}>
        <div className={styles.foundId}>아이디</div>
        <div className={styles.foundIdResult}>{maskedId}</div>
      </div>

      <div className={styles.findLinks}>
        <AuthActionLink
          text="비밀번호 찾기"
          onClick={() => handleChangeView("FIND_PW")}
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
