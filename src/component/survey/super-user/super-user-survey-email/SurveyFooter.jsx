import styles from "./SurveyStatusModal.module.css";

const SurveyFooter = ({ nextStatus, onNextStatusButtonClick }) => {
  return (
    <div className={styles.pageFooter}>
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
