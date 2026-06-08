const ButtonArea = ({
  onPrevClick,
  currentQuestionIndex,
  onNextClick,
  totalCount,
  onSubmitClick,
  onTempSaveClick,
}) => {
  return (
    <div className="button-area">
      <button
        type="button"
        className="btn prev-btn"
        onClick={onPrevClick}
        disabled={currentQuestionIndex === 0}
      >
        이전
      </button>

      <button
        type="button"
        className="btn next-btn"
        onClick={onNextClick}
        disabled={currentQuestionIndex === totalCount - 1}
      >
        다음
      </button>

      <span></span>
      <button
        type="button"
        className="btn save-button"
        onClick={onTempSaveClick}
      >
        임시 저장
      </button>

      <button
        type="button"
        className="btn submit-button"
        onClick={onSubmitClick}
      >
        최종 제출
      </button>
    </div>
  );
};

export default ButtonArea;
