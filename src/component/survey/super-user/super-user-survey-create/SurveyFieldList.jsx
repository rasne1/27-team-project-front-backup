import SurveyFieldItem from "./SurveyFieldItem.jsx";

const SurveyFieldList = ({
  fields,
  onFieldAdd,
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
  return (
    <div className="field-list">
      {fields.map((field, idx) => (
        <SurveyFieldItem
          key={field.id}
          field={field}
          fieldNumber={idx + 1}
          onFieldDelete={onFieldDelete}
          onFieldNameChange={onFieldNameChange}
          onQuestionAdd={onQuestionAdd}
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

      <button className="btn btn-field-add" onClick={onFieldAdd}>
        + 설문 분야 추가
      </button>
    </div>
  );
};

export default SurveyFieldList;
