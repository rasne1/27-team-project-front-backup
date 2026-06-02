import { userFetchCheckMyPagePassword } from "../../../../../https/user/userFetch";
import { useRef } from "react";
import styles from "../../../css/userPage.module.css";

const PasswordCheck = ({ onClose, onSuccess, onRestricted }) => {
  const passwordRef = useRef();
  const onSubmitPasswordCheckHandler = async (event) => {
    event.preventDefault();

    const usrPassword = passwordRef.current?.value || "";
    if (!usrPassword.trim()) {
      alert("비밀번호를 입력하세요.");
      return;
    }

    const result = await userFetchCheckMyPagePassword(usrPassword);

    if (result.passwordMatched) {
      onSuccess();
      return;
    }

    if (result.myPageFailCount >= 5) {
      alert("5회 이상 일치하지 않아서 로그인 30분 제한 처리됐습니다.");
      onRestricted();
      return;
    }

    alert("비밀번호가 일치하지 않습니다.");
    passwordRef.current.value = "";
    passwordRef.current.focus();
  };

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalBox}>
        <form onSubmit={onSubmitPasswordCheckHandler}>
          <h2>비밀번호 확인</h2>

          <div className={styles.searchArea}>
            <input
              type="password"
              ref={passwordRef}
              autoFocus
              autoComplete="current-password"
              placeholder="비밀번호를 입력하세요."
            />
            <span>5회 이상 틀릴 경우, 30분 동안 로그인할 수 없습니다.</span>
          </div>

          <div className={styles.buttonArea}>
            <button type="button" className="cancel-btn" onClick={onClose}>
              취소
            </button>
            <button type="submit" className="submit-btn">
              확인
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PasswordCheck;
