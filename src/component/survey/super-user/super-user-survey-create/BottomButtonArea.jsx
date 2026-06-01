const BottomButtonArea = ({ onSaveSurvey, onAddSection }) => {
  return (
    <div className="bottom-button-area">
      <div className="bottom-left-area">
        <button
          type="button"
          className="outline-blue-btn"
          onClick={onAddSection}
        >
          ＋ 분야 추가
        </button>
      </div>

      <div className="bottom-right-area">
        <button type="button" className="cancel-button">
          취소
        </button>

        <button type="button" className="save-btn" onClick={onSaveSurvey}>
          저장
        </button>
      </div>
    </div>
  );
};

export default BottomButtonArea;
