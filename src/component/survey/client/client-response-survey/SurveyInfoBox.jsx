const SurveyInfoBox = ({ surveyData }) => {
  return (
    <div className="survey-info-box">
      <div className="survey-info-row">
        <div className="survey-info-label">부제목</div>
        <div className="survey-info-value">{surveyData.subtitle}</div>
      </div>

      <div className="survey-info-row">
        <div className="survey-info-label">개요</div>
        <div className="survey-info-value">{surveyData.overview}</div>
      </div>
    </div>
  );
};

export default SurveyInfoBox;
