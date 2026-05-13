const RightArea = ({ surveys, getStatusClassName }) => {
  return (
    <div className="right-area">
      <div className="status-card">
        <div className="status-card-title">진행중 설문 상태</div>

        <div className="survey-status-list">
          {surveys.map((survey) => (
            <div className="survey-status-item" key={survey.id}>
              <span className="survey-title">{survey.title}</span>
              <span
                className={`status-badge ${getStatusClassName(survey.status)}`}
              >
                {survey.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      <button type="button" className="disabled-answer-button" disabled>
        응답하기 (비활성화)
      </button>

      <p className="disabled-message">취소된 설문은 재응답이 불가능합니다.</p>
    </div>
  );
};

export default RightArea;
