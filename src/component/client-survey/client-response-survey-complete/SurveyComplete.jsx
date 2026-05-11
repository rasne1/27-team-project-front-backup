import "./css/index.css";

const SurveyComplete = () => {
  return (
    <div className="complete-wrapper">
      <h2 className="page-title">응답 완료</h2>

      <section className="complete-content">
        <div className="check-icon-wrap">
          <div className="check-icon">✓</div>
        </div>

        <h3 className="complete-title">설문 응답이 완료되었습니다.</h3>
        <p className="complete-message">참여해 주셔서 감사합니다.</p>

        <div className="complete-info-box">
          <div className="info-label-area">
            <div>설문 제목</div>
            <div>제출 일시</div>
            <div>응답 문항 수</div>
            <div>참여 상태</div>
          </div>

          <div className="info-value-area">
            <div>2026 서비스 만족도 조사</div>
            <div>2024-05-20 14:32</div>
            <div>5문항 (전체 5문항)</div>
            <div>
              <span className="complete-badge">응답 완료</span>
            </div>
          </div>
        </div>

        <div className="complete-button-area">
          <button type="button" className="view-answer-button">
            응답 내용 보기
          </button>

          <button type="button" className="survey-list-button">
            설문 목록으로
          </button>
        </div>
      </section>
    </div>
  );
};

export default SurveyComplete;
