import styles from "./SurveyStatusModal.module.css";

const SurveyHeader = ({ surveyName, currentStatus }) => {
  return (
    <div className={styles.pageHeader}>
      <div className={styles.headerLeft}>
        <span className={styles.headerLabel}>설문명</span>
        <span className={styles.headerValue}>{surveyName}</span>
      </div>
      <div className={styles.headerRight}>
        <span className={styles.headerLabel}>상태</span>
        <span
          className={`${styles.statusBadge} ${styles[`status-${currentStatus}`]}`}
        >
          {currentStatus}
        </span>
      </div>
    </div>
  );
};

export default SurveyHeader;
