import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { fetchWrapper } from "./utils/fetchWrapper";
import spsLogo from "./image/SPS_logo.png";
import styles from "./css/LoginModal.module.css";
import { Input } from "../template/Input";

const ChangePasswordView = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const userType = window.location.pathname.split("/")[1];
  const token = searchParams.get("token");

  const [password, setPassword] = useState("");
  const [passwordCheck, setPasswordCheck] = useState("");
  const [isValidating, setIsValidating] = useState(true);

  useEffect(() => {
    const checkToken = async () => {
      try {
        const currentIp = window.location.hostname;
        await fetchWrapper.get(
          `http://${currentIp}:8080/api/${userType}/changePassword?token=${token}`,
        );
        setIsValidating(false);
      } catch (error) {
        alert(
          error.response.message ||
            "이미 사용되었거나 만료된 링크입니다. 비밀번호 찾기를 다시 진행해주세요.",
        );
        navigate("/");
      }
    };

    if (token) {
      checkToken();
    } else {
      alert(
        "이미 사용되었거나 만료된 링크입니다. 비밀번호 찾기를 다시 진행해주세요.",
      );
      navigate("/");
    }
  }, [token, navigate]);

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
      const currentIp = window.location.hostname;
      const response = await fetchWrapper.post(
        `http://${currentIp}:8080/api/${userType}/changePassword`,
        {
          token: token,
          password: password,
          passwordCheck: passwordCheck,
        },
      );

      alert(response.message || "비밀번호가 성공적으로 변경되었습니다.");
      navigate("/");
    } catch (error) {
      alert(
        error.response.message ||
          "비밀번호 변경에 실패했습니다. 다시 시도해 주세요.",
      );
    }
  };

  if (isValidating) {
    return (
      <div className={styles.validate}>링크 유효성을 검증하고 있습니다...</div>
    );
  }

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
              autocomplete="off"
              required
            />

            <Input
              label="비밀번호 확인"
              type="password"
              name="newPasswordCheck"
              value={passwordCheck}
              onChange={(e) => setPasswordCheck(e.target.value)}
              autocomplete="off"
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
