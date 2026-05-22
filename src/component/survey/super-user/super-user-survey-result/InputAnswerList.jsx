const InputAnswerList = ({ answers }) => {
  return (
    <div className="input-answer-list">
      <ul>
        {answers.map((answer, idx) => (
          <li key={idx}>{answer}</li>
        ))}
      </ul>
      {answers.length > 5 && <span className="scroll-hint">스크롤</span>}
    </div>
  );
};

export default InputAnswerList;
