const SurveyQuestionHeader = ({ onAddSection }) => {
  return (
    <section className="survey-question-header">
      <div>
        <h3>설문 문항 구성</h3>
        <p>
          설문은 여러 분야로 구성할 수 있으며, 각 분야에 질문을 추가할 수
          있습니다.
        </p>
      </div>

      <div className="header-button-area">
        <button
          type="button"
          className="outline-blue-btn"
          onClick={onAddSection}
        >
          ＋ 분야 추가
        </button>
      </div>
    </section>
  );
};
export default SurveyQuestionHeader;
