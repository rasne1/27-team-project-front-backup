// const fieldOption = ["a", "b", "c", "d", "e"];

const SurveyCreateHeader = ({ surveyInfo, onSurveyInfoChange }) => {
  const { name, field, startDate, endDate, expectedTime } = surveyInfo;

  return (
    <div className="create-header">
      <div className="header-field">
        <span className="field-label">설문형</span>
        <input
          className="field-input"
          type="text"
          value={name}
          onChange={(e) => onSurveyInfoChange("name", e.target.value)}
        />
      </div>

      <div className="header-divider" />

      <div className="header-field">
        <span className="field-label">설문 분야</span>
        <input
          className="field-input"
          type="text"
          value={field}
          onChange={(e) => onSurveyInfoChange("field", e.target.value)}
        />
      </div>

      <div className="header-divider" />

      <div className="header-field">
        <span className="field-label">설문 기간</span>
        <div className="date-range">
          <input
            className="field-input date-input"
            type="date"
            value={startDate}
            onChange={(e) => onSurveyInfoChange("startDate", e.target.value)}
          />
          <span className="date-separator">~</span>
          <input
            className="field-input date-input"
            type="date"
            value={endDate}
            onChange={(e) => onSurveyInfoChange("endDate", e.target.value)}
          />
        </div>
      </div>

      <div className="header-divider" />

      <div className="header-field">
        <span className="field-label">예상 완료 시간(분)</span>
        <div className="duration-input-group">
          <input
            className="field-input duration-input"
            type="number"
            min="1"
            step="1"
            placeholder="예: 50"
            value={expectedTime}
            onChange={(e) => onSurveyInfoChange("expectedDate", e.target.value)}
          />
        </div>
      </div>
    </div>
  );
};

export default SurveyCreateHeader;
