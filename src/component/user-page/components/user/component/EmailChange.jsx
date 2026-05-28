import styles from "../../../css/userPage.module.css";
import { Input } from "../../../../template/Input";

const EmailChange = ({
  currentEmail = "",
  value = "",
  onChange = () => {},
  onClose = () => window.close(),
  onChangeButtonClick = () => {},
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
        <Input
          id="change-email"
          label="새로운 이메일"
          type="email"
          value={value}
          onChange={onChange}
          placeholder="변경할 이메일을 입력하세요."
        />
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
