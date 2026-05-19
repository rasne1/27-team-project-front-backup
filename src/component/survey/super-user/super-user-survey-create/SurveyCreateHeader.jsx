const SurveyCreateHeader = ({ surveyInfo, onInfoChange }) => {
  const { title, subtitle, surveyor, startDate, endDate, overview } =
    surveyInfo;

  return (
    <div className="create-info">
      <div className="info-row">
        <input
          className="info-input"
          type="text"
          placeholder="설문 제목을 입력하세요."
          value={title}
          onChange={(e) => onInfoChange("title", e.target.value)}
        />
      </div>

      <div className="info-row">
        <input
          className="info-input"
          type="text"
          placeholder="설문 부제목을 입력하세요."
          value={subtitle}
          onChange={(e) => onInfoChange("subtitle", e.target.value)}
        />
      </div>

      <div className="info-row">
        <input
          className="info-input"
          type="text"
          placeholder="설문자를 입력하세요."
          value={surveyor}
          onChange={(e) => onInfoChange("surveyor", e.target.value)}
        />
      </div>

      <div className="info-row">
        <input
          className="info-input"
          type="text"
          placeholder="설문 시작 일자를 입력하세요."
          value={startDate}
          onFocus={(e) => (e.target.type = "date")}
          onBlur={(e) => (e.target.type = "text")}
          onChange={(e) => onInfoChange("startDate", e.target.value)}
        />
        <span className="date-separator">~</span>
        <input
          className="info-input"
          type="text"
          placeholder="설문 종료 일자를 입력하세요."
          value={endDate}
          onFocus={(e) => (e.target.type = "date")}
          onBlur={(e) => (e.target.type = "text")}
          onChange={(e) => onInfoChange("endDate", e.target.value)}
        />
      </div>

      <div className="info-row">
        <input
          className="info-textarea"
          placeholder="설문 개요를 입력하세요."
          value={overview}
          onChange={(e) => onInfoChange("overview", e.target.value)}
        />
      </div>
    </div>
  );
};

export default SurveyCreateHeader;
