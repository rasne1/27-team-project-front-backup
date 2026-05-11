import styles from './css/LoginModal.module.css';
import spsLogo from './image/SPS_logo.png';
import naverLogo from './image/naver_logo.png';
import googleLogo from './image/google_logo.png';
import githubLogo from './image/github_logo.png';

import { loginPageActions } from '../../../toolkit/slices/loginPageSlice';
import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';

export const LoginView = () => {
  const loginDispatch = useDispatch();

  const handleClose = () => {
    loginDispatch(loginPageActions.closeModal());
  };

  return (
    <>
      {/* 왼쪽: 로고 섹션 */}
      <div className={styles.logoSection}>
        <img src={spsLogo} alt="SPS Logo" className={styles.mainLogo} />
        <h1 className={styles.welcomeText}>환영합니다!</h1>
      </div>

      {/* 오른쪽: 로그인 폼 섹션 */}
      <div className={styles.formSection}>
        <h2 className={styles.title}>로그인</h2>

        <div className={styles.inputGroup}>
          <label>아이디</label>
          <input type="text" className={styles.input} />
        </div>

        <div className={styles.inputGroup}>
          <label>비밀번호</label>
          <input type="password" className={styles.input} />
        </div>

        <div className={styles.buttonRow}>
          <button className={styles.loginBtn}>로그인</button>
        </div>

        <div className={styles.findLinks}>
          <span
            className={styles.link}
            onClick={() =>
              loginDispatch(loginPageActions.changeView('FIND_ID'))
            }
          >
            아이디 찾기
          </span>
          <span
            className={styles.link}
            onClick={() =>
              loginDispatch(loginPageActions.changeView('FIND_PW'))
            }
          >
            비밀번호 찾기
          </span>
        </div>

        {/* 소셜 로그인 박스 */}
        <div className={styles.socialBox}>
          <p className={styles.socialTitle}>소셜 계정으로 로그인</p>
          <div className={styles.socialIcons}>
            <img src={naverLogo} alt="Naver" className={styles.socialIcon} />
            <img src={googleLogo} alt="Google" className={styles.socialIcon} />
            <img src={githubLogo} alt="Github" className={styles.socialIcon} />
          </div>
        </div>

        <p className={styles.footerText}>
          아직 회원이 아니신가요?{' '}
          <Link
            to="/sign-up"
            className={styles.signupLink}
            onClick={handleClose}
          >
            회원가입
          </Link>
        </p>
      </div>

      <button className={styles.closeBtn} onClick={handleClose}>
        ×
      </button>
    </>
  );
};
