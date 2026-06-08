const ResultMetaBox = ({ surveyResult }) => {
  return (
    <section className="result-meta-box">
      <div className="result-meta-item">
        <span className="meta-label">참여 상태</span>
        <span className="complete-badge">{surveyResult.responseStatus}</span>
      </div>

      <div className="result-meta-item">
        <span className="meta-label">응답일</span>
        <span>{surveyResult.submitDate}</span>
      </div>

      <div className="result-meta-item">
        <span className="meta-label">설문 기간</span>
        <span>{surveyResult.surveyPeriod}</span>
      </div>

      <div className="result-meta-item">
        <span className="meta-label">총 문항</span>
        <span>{surveyResult.totalQuestionCount}문항</span>
      </div>
    </section>
  );
};

export default ResultMetaBox;
