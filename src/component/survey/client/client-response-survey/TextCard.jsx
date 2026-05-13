const TextCard = ({ answer, setAnswer }) => {
  return (
    <div className="question-card text-card">
      <div className="question-title">
        <span>Q2.</span>
        <p>
          서비스에서 가장 만족스러웠던 점은 무엇인가요? (간단히 작성해주세요)
        </p>
      </div>

      <input
        type="text"
        className="answer-input"
        placeholder="응답을 입력해주세요 (최대 300자)"
        maxLength={300}
        value={answer}
        onChange={(event) => setAnswer(event.target.value)}
      />
    </div>
  );
};
export default TextCard;
