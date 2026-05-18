import styles from './css/LoginModal.module.css';
import naverLogo from './image/naver_logo.png';
import googleLogo from './image/google_logo.png';
import githubLogo from './image/github_logo.png';

import { fetchWrapper } from './utils/fetchWrapper.js';
import { loginPageActions } from '../../toolkit/slices/loginPageSlice';
import { useDispatch } from 'react-redux';
import { AuthActionLink } from './layout/AuthActionLink';
import { AuthLayout } from './layout/AuthLayout';
import { AuthInput } from './layout/AuthInput';
import { useRef } from 'react';

export const LoginView = () => {
  const dispatch = useDispatch();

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
        `http://${currentIp}:8080/api/user/test/login`,
        loginData,
      );
      sessionStorage.setItem('accessToken', data.token);

      alert('로그인 성공!');
      dispatch(loginPageActions.closeModal());
    } catch (error) {
      console.error('로그인 실패:', error.message);
    }
  };

  return (
    <AuthLayout title="로그인">
      <form ref={formAreaRef} onSubmit={(e) => e.preventDefault()}>
        <AuthInput label="아이디" name="usrId" />
        <AuthInput label="비밀번호" name="usrPassword" type="password" />
        <div className={styles.buttonRow}>
          <button className={styles.loginBtn} onClick={onClickSaveButton}>
            로그인
          </button>
        </div>
      </form>

      <div className={styles.findLinks}>
        <AuthActionLink
          text="아이디 찾기"
          onClick={() => handleChangeView('FIND_ID')}
        />
        <AuthActionLink
          text="비밀번호 찾기"
          onClick={() => handleChangeView('FIND_PW')}
        />
      </div>

      <div className={styles.socialBox}>
        <p className={styles.socialTitle}>소셜 계정으로 로그인</p>
        <div className={styles.socialIcons}>
          <img src={naverLogo} alt="Naver" className={styles.socialIcon} />
          <img src={googleLogo} alt="Google" className={styles.socialIcon} />
          <img src={githubLogo} alt="Github" className={styles.socialIcon} />
        </div>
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
