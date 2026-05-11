import styles from './css/LoginModal.module.css';
import spsLogo from './image/SPS_logo.png';

import { loginPageActions } from '../../../toolkit/slices/loginPageSlice';
import { useDispatch } from 'react-redux';

export const SignUpView = () => {
  const signUpDispatch = useDispatch();

  return (
    <>
      {/* 왼쪽: 로고 섹션 */}
      <div className={styles.signUpWrapper}>
        <div className={styles.signUpForm}>
          {/* 오른쪽: 로그인 폼 섹션 */}
          <div className={styles.signLogoSection}>
            <img src={spsLogo} alt="SPS Logo" className={styles.mainLogo} />
            <h1 className={styles.welcomeText}>환영합니다!</h1>
          </div>
          <div className={styles.signFormSection}>
            <h2 className={styles.title}>회원가입</h2>

            <div className={styles.inputGroup}>
              <label>이름</label>
              <input type="text" className={styles.input} />
            </div>

            <div className={styles.inputGroup}>
              <label>회사명</label>
              <input type="text" className={styles.input} />
            </div>
            <div className={styles.inputGroup}>
              <label>이메일</label>
              <input type="text" className={styles.input} />
            </div>

            <div className={styles.inputGroup}>
              <label>비밀번호</label>
              <input type="text" className={styles.input} />
            </div>
            <div className={styles.inputGroup}>
              <label>비밀번호 확인</label>
              <input type="text" className={styles.input} />
            </div>

            <div className={styles.buttonRow}>
              <button className={styles.signUpBtn}>회원가입</button>
            </div>

            <div className={styles.findLinks}>
              <span
                className={styles.link}
                onClick={() =>
                  signUpDispatch(loginPageActions.changeView('FIND_ID'))
                }
              >
                아이디 찾기
              </span>
              <span
                className={styles.link}
                onClick={() =>
                  signUpDispatch(loginPageActions.changeView('FIND_PW'))
                }
              >
                비밀번호 찾기
              </span>
            </div>

            <p className={styles.footerText}>
              이미 계정이 있으신가요??{' '}
              <span
                className={styles.signupLink}
                onClick={() =>
                  signUpDispatch(loginPageActions.changeView('LOGIN'))
                }
              >
                로그인 하러 가기
              </span>
            </p>
          </div>
        </div>
      </div>
    </>
  );
};
