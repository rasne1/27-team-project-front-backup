const BottomButtonArea = ({ onSaveSurvey }) => {
  return (
    <div className="bottom-button-area">
      <button type="button" className="cancel-btn">
        취소
      </button>
      <button type="button" className="save-btn" onClick={onSaveSurvey}>
        저장
      </button>
    </div>
  );
};

export default BottomButtonArea;
