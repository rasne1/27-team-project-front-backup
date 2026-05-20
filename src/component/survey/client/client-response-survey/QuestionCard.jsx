const QuestionCard = ({ currentQuestion, answers, onAnswerChange }) => {
  return (
    <section className="question-card">
      <div className="question-title-row">
        <span className="question-number">Q{currentQuestion.number}.</span>
        <span className="question-content">{currentQuestion.content}</span>
      </div>

      {currentQuestion.type === "SCALE" && (
        <div className="option-list">
          {currentQuestion.options.map((option) => (
            <label className="option-item" key={option}>
              <input
                type="radio"
                name={currentQuestion.questionId}
                value={option}
                checked={answers[currentQuestion.questionId] === option}
                onChange={(event) =>
                  onAnswerChange(currentQuestion.questionId, event.target.value)
                }
              />
              <span className="option-span">{option}</span>
            </label>
          ))}
        </div>
      )}

      {currentQuestion.type === "TEXT" && (
        <textarea
          className="answer-textarea"
          maxLength={300}
          placeholder={currentQuestion.placeholder}
          value={answers[currentQuestion.questionId] ?? ""}
          onChange={(event) =>
            onAnswerChange(currentQuestion.questionId, event.target.value)
          }
        />
      )}
    </section>
  );
};

export default QuestionCard;
