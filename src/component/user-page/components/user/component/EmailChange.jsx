import styles from "../../../css/userPage.module.css";
import inputStyle from "../../../../template/css/input.module.css";
import { MessageInput } from "../../../../template/MessageInput";

const EmailChange = ({
  currentEmail = "",
  formRef,
  message,
  value = "",
  onChangeEmail,
  onClose,
  onChangeButtonClick,
  onClickEmailAuthSend,
  onClickEmailAuthCheck,
}) => {
  return (
    <div className={styles.infoChangeContent}>
      <div className={styles.infoChangeContent}>
        <h2>이메일 변경</h2>
      </div>

      <div className={styles.infoChangeCurrent}>
        <span className={styles.infoChangeCurrentLabel}>기존 이메일</span>
        <strong className={styles.infoChangeCurrentValue}>
          {currentEmail || "-"}
        </strong>
      </div>

      <div className={styles.infoChangeField}>
        <MessageInput
          id="change-email"
          label="새로운 이메일"
          type="email"
          ref={(el) => (formRef.current.email = el)}
          value={value}
          onChange={onChangeEmail}
          message={message.email}
          placeholder="변경할 이메일을 입력하세요.">
          <button
            type="button"
            className={inputStyle.inputButton}
            onClick={onClickEmailAuthSend}>
            코드 요청
          </button>
        </MessageInput>

        <MessageInput
          id="authentication-code"
          label="인증번호"
          ref={(el) => (formRef.current.authenticateCode = el)}
          message={message.authenticateCode}>
          <button
            type="button"
            className={inputStyle.inputButton}
            onClick={onClickEmailAuthCheck}>
            인증
          </button>
        </MessageInput>
      </div>

      <div className={styles.infoChangeActions}>
        <button type="button" className="cancel-btn" onClick={onClose}>
          취소
        </button>
        <button
          type="button"
          className="submit-btn"
          onClick={onChangeButtonClick}>
          변경
        </button>
      </div>
    </div>
  );
};

export default EmailChange;
