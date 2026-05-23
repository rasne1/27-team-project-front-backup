import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { surveyActions } from "../../../../toolkit/slices/surveySlice.js";

const envTypeMap = {
  "050100": "척도형",
  "050200": "입력형",
  "050300": "선택형",
};

const SurveySection = ({ surveyDetail, currentStatus }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { surveyQuestions } = useSelector((state) => state.survey);

  const isEditable = currentStatus === "작성중";

  const onEditButtonClickHandler = () => {
    dispatch(surveyActions.selectSurvey(surveyDetail?.svId));
    navigate("/create");
  };

  // 분야 -> 질문 -> 옵션 그룹핑
  const groupedByPart = (surveyQuestions ?? []).reduce((acc, row) => {
    const part = row.ptTitle;
    const qst = row.qstContent;
    const envId = row.envId;
    if (!acc[part]) acc[part] = {};
    if (!acc[part][qst]) acc[part][qst] = { envId, options: [] };
    if (row.optContent) acc[part][qst].options.push(row.optContent);
    return acc;
  }, {});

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

      {Object.keys(groupedByPart).length > 0 ? (
        <div className="field-result-list">
          {Object.entries(groupedByPart).map(
            ([ptTitle, questions], fieldIdx) => (
              <div key={fieldIdx} className="field-result-item">
                <p className="field-result-name">분야: {ptTitle}</p>
                {Object.entries(questions).map(
                  ([qstContent, { envId, options }], qIdx) => (
                    <div key={qIdx} className="question-result-item">
                      <p className="question-result-text">
                        질문 {qIdx + 1}. [{envTypeMap[envId] ?? envId}]{" "}
                        {qstContent}
                      </p>

                      {envId === "050100" && options.length > 0 && (
                        <div className="scale-result-row">
                          {options.map((opt, i) => (
                            <span key={i} className="scale-result-label">
                              {i + 1}. {opt}
                            </span>
                          ))}
                        </div>
                      )}

                      {envId === "050200" && (
                        <div className="input-result-box">사용자 자유 입력</div>
                      )}

                      {envId === "050300" && options.length > 0 && (
                        <div className="options-result-col">
                          {options.map((opt, i) => (
                            <span key={i} className="option-result-item">
                              - {opt}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  ),
                )}
              </div>
            ),
          )}
        </div>
      ) : (
        <div className="section-empty">등록된 설문 문항이 없습니다.</div>
      )}
    </div>
  );
};

export default SurveySection;
