const questionType = ["척도형", "입력형", "선택형"];
const options = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const ScaleOptions = ({
  question,
  fieldId,
  onScaleCountChange,
  onScaleLabelChange,
}) => {
  const { id, scaleCount, scaleLabels = [] } = question;

  return (
    <div className="question-sub">
      <div className="sub-field">
        <span className="sub-label">척도 수</span>
        <select
          className="sub-select"
          value={scaleCount}
          onChange={(e) =>
            onScaleCountChange(fieldId, id, Number(e.target.value))
          }
        >
          {options.map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>
      </div>
      <div className="sub-field scale-labels-field">
        <span className="sub-label">척도 선택안</span>
        <div className="scale-labels-row">
          {scaleLabels.map((label, idx) => (
            <input
              key={idx}
              className="sub-input scale-label-input"
              type="text"
              placeholder={`${idx + 1}번`}
              value={label}
              onChange={(e) =>
                onScaleLabelChange(fieldId, id, idx, e.target.value)
              }
            />
          ))}
        </div>
      </div>
    </div>
  );
};

const InputOptions = ({ question, fieldId, onQuestionChange }) => {
  const { id, answerText } = question;

  return (
    <div className="question-sub">
      <textarea
        className="answer-textarea"
        placeholder="내용을 자유롭게 입력하세요"
        value={answerText}
        onChange={(e) =>
          onQuestionChange(fieldId, id, "answerText", e.target.value)
        }
      />
    </div>
  );
};

const SelectOptions = ({
  question,
  fieldId,
  onOptionAdd,
  onOptionChange,
  onOptionDelete,
}) => {
  const { id, options } = question;

  return (
    <div className="question-sub">
      <div className="options-col">
        {options.map((opt, idx) => (
          <div key={idx} className="option-row">
            <input type="checkbox" />
            <input
              className="sub-input option-input"
              type="text"
              placeholder={`선택값 ${idx + 1}`}
              value={opt}
              onChange={(e) => onOptionChange(fieldId, id, idx, e.target.value)}
            />
            <button
              className="btn-option-delete"
              onClick={() => onOptionDelete(fieldId, id, idx)}
            >
              ×
            </button>
          </div>
        ))}
        <button
          className="btn btn-option-add"
          onClick={() => onOptionAdd(fieldId, id)}
        >
          선택값 추가
        </button>
      </div>
    </div>
  );
};

const SurveyQuestionItem = ({
  question,
  questionNumber,
  fieldId,
  onQuestionDelete,
  onQuestionChange,
  onQuestionTypeChange,
  onScaleCountChange,
  onScaleLabelChange,
  onOptionAdd,
  onOptionChange,
  onOptionDelete,
}) => {
  const { id, text, type } = question;

  return (
    <div className="question-item">
      <div className="question-header">
        <div className="question-title-row">
          <span className="question-number">{questionNumber}.</span>
          <input
            className="question-text-input"
            type="text"
            placeholder="설문을 입력하세요."
            value={text}
            onChange={(e) =>
              onQuestionChange(fieldId, id, "text", e.target.value)
            }
          />
        </div>
        <button
          className="btn btn-delete"
          onClick={() => onQuestionDelete(fieldId, id)}
        >
          삭제
        </button>
      </div>

      <div className="question-options-row">
        <div className="sub-field">
          <span className="sub-label">설문 유형</span>
          <select
            className="sub-select"
            value={type}
            onChange={(e) => onQuestionTypeChange(fieldId, id, e.target.value)}
          >
            {questionType.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>

      {type === "척도형" && (
        <ScaleOptions
          question={question}
          fieldId={fieldId}
          onScaleCountChange={onScaleCountChange}
          onScaleLabelChange={onScaleLabelChange}
        />
      )}
      {type === "입력형" && (
        <InputOptions
          question={question}
          fieldId={fieldId}
          onQuestionChange={onQuestionChange}
        />
      )}
      {type === "선택형" && (
        <SelectOptions
          question={question}
          fieldId={fieldId}
          onOptionAdd={onOptionAdd}
          onOptionChange={onOptionChange}
          onOptionDelete={onOptionDelete}
        />
      )}
    </div>
  );
};

export default SurveyQuestionItem;
