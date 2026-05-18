import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { surveyActions } from "../../../../toolkit/slices/surveySlice.js";

const SurveySection = ({ surveyDetail, currentStatus }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const isEditable = currentStatus === "작성중";

  const onEditButtonClickHandler = () => {
    dispatch(surveyActions.selectSurvey(surveyDetail?.surveyId));
    navigate("/survey/survey-create");
  };

  return (
    <div className="survey-section">
      <div className="section-header">
        <span className="section-title">설문 문항</span>
        <div className="section-btns">
          {isEditable && (
            <button
              className="btn btn-outline"
              onClick={onEditButtonClickHandler}
            >
              수정
            </button>
          )}
        </div>
      </div>

      {surveyDetail?.fields?.length > 0 ? (
        <div className="field-result-list">
          {surveyDetail.fields.map((field, fieldIdx) => (
            <div key={field.fieldId ?? fieldIdx} className="field-result-item">
              <p className="field-result-name">
                {fieldIdx + 1}. {field.name}
              </p>
              {field.questions?.map((question, qIdx) => (
                <div
                  key={question.questionId ?? qIdx}
                  className="question-result-item"
                >
                  <p className="question-result-text">
                    {qIdx + 1}. {question.text}
                    <span className="question-result-type">
                      [{question.type}]
                    </span>
                  </p>
                  {question.type === "척도형" && (
                    <div className="scale-result-row">
                      {question.scaleLabels?.map((label, i) => (
                        <span key={i} className="scale-result-label">
                          {i + 1}. {label}
                        </span>
                      ))}
                    </div>
                  )}
                  {question.type === "선택형" && (
                    <div className="options-result-col">
                      {question.options?.map((opt, i) => (
                        <span key={i} className="option-result-item">
                          ☐ {opt}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      ) : (
        <div className="section-empty">등록된 설문 문항이 없습니다.</div>
      )}
    </div>
  );
};

export default SurveySection;
