const SurveyBasicCard = ({ surveyData, onBasicInfoChange, loginUserId }) => {
  return (
    <section className="survey-basic-card">
      <div className="basic-form">
        <div className="form-field">
          <label>설문 제목</label>
          <input
            type="text"
            className="text-input"
            value={surveyData.title}
            onChange={(event) => onBasicInfoChange("title", event.target.value)}
          />
        </div>

        <div className="form-field">
          <label>설문 부제목</label>
          <input
            type="text"
            className="text-input"
            value={surveyData.subtitle}
            onChange={(event) =>
              onBasicInfoChange("subtitle", event.target.value)
            }
          />
        </div>

        <div className="form-field">
          <label>설문 개요</label>
          <textarea
            className="overview-textarea"
            value={surveyData.overview}
            onChange={(event) =>
              onBasicInfoChange("overview", event.target.value)
            }
          />
        </div>

        <div className="form-field">
          <label>설문자</label>
          <input
            type="text"
            className="text-input readonly-input"
            value={loginUserId}
            readOnly
          />
        </div>

        <div className="form-field">
          <label>설문 기간</label>
          <div className="date-range">
            <input
              type="date"
              value={surveyData.startDate}
              onChange={(event) =>
                onBasicInfoChange("startDate", event.target.value)
              }
            />
            <span>~</span>
            <input
              type="date"
              value={surveyData.endDate}
              onChange={(event) =>
                onBasicInfoChange("endDate", event.target.value)
              }
            />
          </div>
        </div>

        <div className="form-field">
          <label>예상 완료 시간</label>
          <div className="minute-input">
            <input
              type="number"
              min="1"
              value={surveyData.expectedCompletionTime}
              onChange={(event) =>
                onBasicInfoChange("expectedCompletionTime", event.target.value)
              }
            />
            <span>분</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SurveyBasicCard;
