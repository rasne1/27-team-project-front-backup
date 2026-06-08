const ResultProgressArea = ({ surveyResult, progressPercent }) => {
  return (
    <section className="result-progress-area">
      <div className="result-progress-text">
        <span>
          {surveyResult.answeredQuestionCount} /{" "}
          {surveyResult.totalQuestionCount}
        </span>
        <strong>{progressPercent}% 응답 완료</strong>
      </div>

      <div className="result-progress-bar">
        <div
          className="result-progress-fill"
          style={{ width: `${progressPercent}%` }}
        />
      </div>
    </section>
  );
};

export default ResultProgressArea;
