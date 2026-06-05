const ResultPartList = ({ surveyResult, renderAnswer }) => {
  return (
    <section className="result-part-list">
      {surveyResult.parts.map((part, partIndex) => (
        <div key={part.ptId} className="result-part-section">
          <div className="result-part-header">
            <span className="part-number">분야 {partIndex + 1}</span>
            <span className="part-title">{part.ptTitle}</span>
          </div>

          <div className="result-question-list">
            {part.questions.map((question) => (
              <div key={question.qstId} className="result-question-row">
                <div className="result-question-title">
                  <span className="question-number">Q{question.qstOrder}.</span>
                  <span>{question.qstContent}</span>
                </div>

                {renderAnswer(question)}
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
};

export default ResultPartList;
