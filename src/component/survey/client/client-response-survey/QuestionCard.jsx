const QuestionCard = ({ satisfaction, setSatisfaction }) => {
  return (
    <div className="question-card">
      <div className="question-title">
        <span>Q1.</span>
        <p>우리 서비스 전반에 대한 만족도는 어느 정도인가요?</p>
      </div>

      <div className="radio-list">
        {["매우 만족", "만족", "보통", "불만족", "매우 불만족"].map((item) => (
          <label key={item} className="radio-item">
            <input
              type="radio"
              name="satisfaction"
              value={item}
              checked={satisfaction === item}
              onChange={(event) => setSatisfaction(event.target.value)}
            />
            <span>{item}</span>
          </label>
        ))}
      </div>
    </div>
  );
};
export default QuestionCard;
