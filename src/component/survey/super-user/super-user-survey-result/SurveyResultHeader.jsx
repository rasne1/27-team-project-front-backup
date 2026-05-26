import styles from "./SurveyResult.module.css";

const SurveyResultHeader = ({ surveyName, field, totalRespondents }) => {
  return (
    <div className={styles.resultHeader}>
      <div className={styles.resultHeaderLeft}>
        <h2 className={styles.resultTitle}>설문 답변 보기</h2>
        <p className={styles.resultSurveyName}>설문명: {surveyName}</p>
        <p className={styles.resultField}>분야: {field}</p>
      </div>
      <div>
        <span className={styles.resultTotal}>
          전체 응답자: {totalRespondents}명
        </span>
      </div>
    </div>
  );
};

export default SurveyResultHeader;
