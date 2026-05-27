import styles from "./SurveyStatusModal.module.css";
import { useNavigate } from "react-router-dom";

const SurveyFooter = ({ nextStatus, onNextStatusButtonClick }) => {
  const navigate = useNavigate();
  return (
    <div className={styles.pageFooter}>
      <button
        className={styles.customBtn}
        onClick={() => navigate(-1)} // ← 이전 페이지(목록)로 이동
      >
        목록으로
      </button>
      <div className={styles.footerRight}>
        {nextStatus && (
          <button
            className={`${styles.customBtn} ${styles.btnNextStatus}`}
            onClick={onNextStatusButtonClick}
          >
            {nextStatus}으로 변경
          </button>
        )}
      </div>
    </div>
  );
};

export default SurveyFooter;
