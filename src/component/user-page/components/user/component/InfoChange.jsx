import { Input } from "../../../../template/Input.jsx";
import styles from "../../../css/userPage.module.css";

const InfoChange = ({
  title,
  label,
  currentValue,
  value,
  onChange,
  onClose,
  onChangeButtonClick,
}) => {
  return (
    <div className={styles.infoChangeContent}>
      <div className={styles.infoChangeContent}>
        <h2>{title}</h2>
      </div>

      <div className={styles.infoChangeCurrent}>
        <span className={styles.infoChangeCurrentLabel}>기존 {label}</span>
        <strong className={styles.infoChangeCurrentValue}>
          {currentValue || "-"}
        </strong>
      </div>

      <div className={styles.infoChangeField}>
        <Input
          id={`change-${label}`}
          label={`새로운 ${label}`}
          type="text"
          value={value}
          onChange={onChange}
          placeholder={`변경할 ${label}을 입력하세요.`}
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

export default InfoChange;
