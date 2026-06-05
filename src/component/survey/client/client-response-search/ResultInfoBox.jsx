const ResultInfoBox = ({ surveyResult }) => {
  return (
    <section className="result-info-box">
      <div className="result-info-row">
        <div className="result-info-label">부제목</div>
        <div className="result-info-content">{surveyResult.svSubTitle}</div>
      </div>

      <div className="result-info-row">
        <div className="result-info-label">개요</div>
        <div className="result-info-content">{surveyResult.svOverview}</div>
      </div>
    </section>
  );
};

export default ResultInfoBox;
