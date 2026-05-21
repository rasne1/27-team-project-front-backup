const QuestionCard = ({ currentQuestion, answers, onAnswerChange }) => {
  return (
    <section className="question-card">
      <div className="question-title-row">
        <span className="question-number">
          Q{currentQuestion.questionOrder}.
        </span>
        <span className="question-content">{currentQuestion.content}</span>
      </div>

      {currentQuestion.type === "척도형" && (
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

      {currentQuestion.type === "선택형" && (
        <div className="option-list">
          {currentQuestion.options.map((option) => {
            const selectedOptions = Array.isArray(
              answers[currentQuestion.questionId],
            )
              ? answers[currentQuestion.questionId]
              : [];

            return (
              <label className="option-item" key={option}>
                <input
                  type="checkbox"
                  name={currentQuestion.questionId}
                  value={option}
                  checked={selectedOptions.includes(option)}
                  onChange={(event) => {
                    const checked = event.target.checked;

                    let nextOptions;

                    if (checked) {
                      nextOptions = [...selectedOptions, option];
                    } else {
                      nextOptions = selectedOptions.filter(
                        (selectedOption) => selectedOption !== option,
                      );
                    }

                    onAnswerChange(currentQuestion.questionId, nextOptions);
                  }}
                />

                <span className="option-span">{option}</span>
              </label>
            );
          })}
        </div>
      )}

      {currentQuestion.type === "입력형" && (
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
