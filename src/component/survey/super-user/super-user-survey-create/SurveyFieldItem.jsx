import SurveyQuestionItem from "./SurveyQuestionItem.jsx";

const SurveyFieldItem = ({
  field,
  fieldNumber,
  onFieldDelete,
  onFieldNameChange,
  onQuestionAdd,
  onQuestionDelete,
  onQuestionChange,
  onQuestionTypeChange,
  onScaleCountChange,
  onScaleLabelChange,
  onOptionAdd,
  onOptionChange,
  onOptionDelete,
}) => {
  const { id, name, questions } = field;

  return (
    <div className="field-item">
      <div className="field-header">
        <div className="field-title-row">
          <span className="field-number">{fieldNumber}.</span>
          <input
            className="field-name-input"
            type="text"
            placeholder="설문 분야를 입력하세요."
            value={name}
            onChange={(e) => onFieldNameChange(id, e.target.value)}
          />
        </div>
        <button className="btn btn-delete" onClick={() => onFieldDelete(id)}>
          삭제
        </button>
      </div>

      <div className="question-list">
        {questions.map((question, idx) => (
          <SurveyQuestionItem
            key={question.id}
            question={question}
            questionNumber={idx + 1}
            fieldId={id}
            onQuestionDelete={onQuestionDelete}
            onQuestionChange={onQuestionChange}
            onQuestionTypeChange={onQuestionTypeChange}
            onScaleCountChange={onScaleCountChange}
            onScaleLabelChange={onScaleLabelChange}
            onOptionAdd={onOptionAdd}
            onOptionChange={onOptionChange}
            onOptionDelete={onOptionDelete}
          />
        ))}
      </div>

      <button
        className="btn btn-question-add"
        onClick={() => onQuestionAdd(id)}
      >
        + 설문 추가
      </button>
    </div>
  );
};

export default SurveyFieldItem;
