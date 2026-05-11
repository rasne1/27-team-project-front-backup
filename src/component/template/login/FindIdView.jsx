import styles from './css/LoginModal.module.css';
import spsLogo from './image/SPS_logo.png';

import { loginPageActions } from '../../../toolkit/slices/loginPageSlice';
import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';

export const FindIdView = () => {
  const findIdDispatch = useDispatch();

  const handleClose = () => {
    findIdDispatch(loginPageActions.closeModal());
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
        <h2 className={styles.title}>아이디 찾기</h2>

        <div className={styles.inputGroup}>
          <label>회사명</label>
          <input type="text" className={styles.input} />
        </div>

        <div className={styles.inputGroup}>
          <label>회원명</label>
          <input type="password" className={styles.input} />
        </div>

        <div className={styles.inputGroup}>
          <label>이메일</label>
          <input type="password" className={styles.input} />
        </div>

        <div className={styles.findLinks}>
          <span
            className={styles.link}
            onClick={() =>
              findIdDispatch(loginPageActions.changeView('FIND_PW'))
            }
          >
            비밀번호 찾기
          </span>
        </div>

        <p className={styles.footerText}>
          로그인 하러갈래?{' '}
          <span
            className={styles.signupLink}
            onClick={() => findIdDispatch(loginPageActions.changeView('LOGIN'))}
          >
            로그인 하러 가기
          </span>
        </p>

        <p className={styles.footerText}>
          아직 회원이 아니신가요?{' '}
          <Link
            to="/sign-up"
            className={styles.signupLink}
            // onClick={() =>
            //   findIdDispatch(loginPageActions.changeView('SIGN_UP'))
            // }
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
