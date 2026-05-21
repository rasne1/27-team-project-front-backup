const ButtonArea = ({
  onPrevClick,
  currentQuestionIndex,
  onNextClick,
  totalCount,
  onSubmitClick,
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

      <button type="button" className="btn submit-btn" onClick={onSubmitClick}>
        마지막 제출
      </button>
    </div>
  );
};

export default ButtonArea;
