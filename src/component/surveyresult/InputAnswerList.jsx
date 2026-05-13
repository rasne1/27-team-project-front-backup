const InputAnswerList = ({ answers }) => {
  return (
    <div className="input-answer-list">
      <ul>
        {answers.map((answer, idx) => (
          <li key={idx}>{answer}</li>
        ))}
      </ul>
    </div>
  );
};

export default InputAnswerList;
