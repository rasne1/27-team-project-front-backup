import { useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { fetchWrapper } from "./utils/fetchWrapper";
import spsLogo from "./image/SPS_logo.png";
import styles from "./css/LoginModal.module.css";
import { Input } from "../template/Input";

const ChangePasswordView = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  // 0. 주소창에서 user 빼오기
  const userType = window.location.pathname.split("/")[1];
  // 1. 주소창의 ?token=xxxx-xxxx 값을 맑게 추출합니다.
  const token = searchParams.get("token");

  const [password, setPassword] = useState("");
  const [passwordCheck, setPasswordCheck] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (password !== passwordCheck) {
      alert("비밀번호가 서로 일치하지 않습니다.");
      return;
    }

    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    if (!passwordRegex.test(password)) {
      alert(
        "비밀번호는 소문자, 대문자, 숫자, 특수문자를 모두 포함하여 8자리 이상으로 입력해야 합니다.",
      );
      return;
    }

    try {
      // 2. 백엔드 ChangePasswordVO 규격(token, password, passwordCheck)에 맞춰 전송
      const currentIp = window.location.hostname;
      const response = await fetchWrapper.post(
        `http://${currentIp}:8080/api/${userType}/changePassword`,
        {
          token: token,
          password: password,
          passwordCheck: passwordCheck,
        },
      );

      // 3. 성공 시 안내 후 메인 화면으로 튕겨주기
      alert(response.message || "비밀번호가 성공적으로 변경되었습니다.");
      navigate("/"); // 관리자 로그인 경로로 이동
    } catch (error) {
      // CommonService 던진 400 에러(만료, 유효하지 않음 등) 처리
      alert(
        error.message || "비밀번호 변경에 실패했습니다. 다시 시도해 주세요.",
      );
    }
  };

  return (
    <div className={styles.signUpWrapper}>
      <div className={styles.signUpForm}>
        <div className={styles.signLogoSection}>
          <img src={spsLogo} alt="SPS Logo" className={styles.mainLogo} />
          <h1 className={styles.welcomeText}>환영합니다!</h1>
        </div>

        <div className={styles.signFormSection}>
          <h2 className={styles.title}>비밀번호 재설정</h2>

          <form onSubmit={handleSubmit}>
            <Input
              label="새로운 비밀번호"
              type="password"
              name="newPassword"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <Input
              label="비밀번호 확인"
              type="password"
              name="newPasswordCheck"
              value={passwordCheck}
              onChange={(e) => setPasswordCheck(e.target.value)}
              required
            />

            <div className={styles.buttonRow}>
              <button type="submit" className={styles.loginBtn}>
                변경하기
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ChangePasswordView;
