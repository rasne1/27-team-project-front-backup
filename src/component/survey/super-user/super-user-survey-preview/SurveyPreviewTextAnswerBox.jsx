import styles from "./css/surveyPreview.module.css";

const PreviewTextAnswerBox = ({ textAnswers }) => {
  const validAnswers = (textAnswers ?? []).filter(
    (item) => item.answContent && item.answContent.trim() !== "",
  );

  if (validAnswers.length === 0) {
    return null;
  }

  return (
    <div className={styles.previewAnswerBox}>
      <div className={styles.previewAnswerTitle}>입력형 응답 결과</div>

      <div className={styles.previewAnswerList}>
        {validAnswers.map((answer, index) => (
          <div className={styles.previewAnswerItem} key={index}>
            <div className={styles.previewAnswerQuestion}>
              {answer.qstContent}
            </div>

            <div className={styles.previewAnswerContent}>
              {answer.answContent}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PreviewTextAnswerBox;
