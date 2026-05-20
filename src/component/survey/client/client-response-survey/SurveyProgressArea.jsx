const SurveyProgressArea = ({ currentNumber, totalCount, progressPercent }) => {
  return (
    <section className="survey-progress-area">
      <div className="progress-info">
        <span>
          {currentNumber} / {totalCount}
        </span>
        <span>{progressPercent}%</span>
      </div>

      <div className="progress-bar">
        <div
          className="progress-bar-fill"
          style={{ width: `${progressPercent}%` }}
        />
      </div>
    </section>
  );
};
export default SurveyProgressArea;
