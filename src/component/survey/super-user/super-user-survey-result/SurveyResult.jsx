import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { surveyThunks } from "../../../../toolkit/slices/surveySlice.js";
import "./SurveyResult.css";
import SurveyResultHeader from "./SurveyResultHeader.jsx";
import SurveyResultItem from "./SurveyResultItem.jsx";
import InputAnswerList from "./InputAnswerList.jsx";

const SurveyResult = () => {
  const dispatch = useDispatch();
  const {
    selectedSurveyId,
    surveyQuestions,
    surveyDetail,
    surveyStat,
    surveyTextAnswer,
  } = useSelector((state) => state.survey);

  useEffect(() => {
    // 확인용 임시 데이터-> 수정필요
    const testId = "SV-20260514-000001";
    dispatch(surveyThunks.getSurveyDetail(testId));
    dispatch(surveyThunks.getSurveyQuestions(testId));
    dispatch(surveyThunks.getSurveyStat(testId));
    dispatch(surveyThunks.getSurveyTextAnswer(testId));
  }, []);

  // useEffect(() => {
  //   if (selectedSurveyId) {
  //     dispatch(surveyThunks.getSurveyDetail(selectedSurveyId));
  //     dispatch(surveyThunks.getSurveyStat(selectedSurveyId));
  //     dispatch(surveyThunks.getSurveyQuestions(selectedSurveyId));
  //     dispatch(surveyThunks.getSurveyTextAnswer(selectedSurveyId));
  //   }
  // }, [selectedSurveyId]);

  // 척도형/선택형 - 질문별 그룹핑
  const statByQuestion = (surveyStat ?? []).reduce((acc, row) => {
    const qst = row.qstContent;
    if (!acc[qst]) acc[qst] = { envId: row.envId, options: [] };
    acc[qst].options.push({
      label: row.optContent,
      count: row.answCount,
    });
    return acc;
  }, {});

  // 입력형 - 질문별 그룹핑
  const textByQuestion = (surveyTextAnswer ?? []).reduce((acc, row) => {
    const qst = row.qstContent;
    if (!acc[qst]) acc[qst] = [];
    acc[qst].push(row.answText);
    return acc;
  }, {});

  // 전체 질문 목록 (순서 유지)
  const statQuestions = Object.entries(statByQuestion).map(
    ([qstContent, { envId, options }]) => ({
      qstContent,
      envId,
      options,
      type: "stat",
    }),
  );

  const textQuestions = Object.entries(textByQuestion).map(
    ([qstContent, answers]) => ({
      qstContent,
      answers,
      type: "text",
    }),
  );

  const totalRespondents = surveyDetail?.cntSbmtId ?? 0;

  return (
    <div className="result-page">
      <SurveyResultHeader
        surveyName={surveyDetail?.svTitle ?? "설문명"}
        field={surveyQuestions?.[0]?.ptTitle ?? "분야명"}
        totalRespondents={totalRespondents}
      />

      <div className="result-list">
        {statQuestions.map((question, idx) => (
          <SurveyResultItem
            key={idx}
            question={question}
            totalRespondents={totalRespondents}
          />
        ))}
        {textQuestions.length > 0 && (
          <div className="result-item">
            {textQuestions.map((question, idx) => (
              <div key={idx} className="text-question-group">
                <p className="result-item-title">
                  (입력형) {question.qstContent}
                </p>
                <InputAnswerList answers={question.answers ?? []} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SurveyResult;
