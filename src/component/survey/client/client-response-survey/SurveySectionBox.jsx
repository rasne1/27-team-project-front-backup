const SurveySectionBox = ({ currentQuestion }) => {
  if (!currentQuestion) {
    return null;
  }

  return (
    <div className="survey-section-box">
      <div className="survey-section-label">분야</div>
      <div className="survey-section-value">
        {currentQuestion.sectionTitle ?? ""}
      </div>
    </div>
  );
};
export default SurveySectionBox;
