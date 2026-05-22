const CancelContentLayout = ({ currentSurvey, checked, setChecked }) => {
  const onCancelClick = () => {
    if (!checked) {
      alert("주의 문구에 동의해야 응답을 취소할 수 있습니다.");
      return;
    }

    alert("응답이 취소되었습니다.");
  };

  return (
    <div className="content-layout">
      <div className="survey-info-card">
        <div className="info-label">설문 제목</div>
        <div className="info-value">{currentSurvey.title}</div>

        <div className="info-label">기간</div>
        <div className="info-value">{currentSurvey.period}</div>

        <div className="info-label">현재 상태</div>
        <div className="info-value">
          <span className="status-badge canceled">{currentSurvey.status}</span>
        </div>
      </div>

      <label className="agree-box">
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => setChecked(e.target.checked)}
        />
        <span>위 내용을 확인하였으며, 응답을 취소하는 것에 동의합니다.</span>
      </label>

      <button type="button" className="cancel-button" onClick={onCancelClick}>
        응답 취소
      </button>

      <div className="notice-box">
        <div className="notice-row">
          <span className="notice-icon">i</span>
          <span>현재 진행 중인 설문만 취소할 수 있습니다.</span>
        </div>
        <div className="notice-row">
          <span className="notice-icon">i</span>
          <span>취소 이후 재 응답은 불가능합니다.</span>
        </div>
      </div>
    </div>
  );
};

export default CancelContentLayout;
