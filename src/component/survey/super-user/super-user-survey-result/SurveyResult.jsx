import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { surveyThunks } from "../../../../toolkit/slices/surveySlice.js";
// 기존의 import "./SurveyResult.css"; 대신 모듈 방식으로 변경합니다.
import styles from "./SurveyResult.module.css";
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
    if (selectedSurveyId) {
      dispatch(surveyThunks.getSurveyDetail(selectedSurveyId));
      dispatch(surveyThunks.getSurveyStat(selectedSurveyId));
      dispatch(surveyThunks.getSurveyQuestions(selectedSurveyId));
      dispatch(surveyThunks.getSurveyTextAnswer(selectedSurveyId));
    }
  }, [selectedSurveyId, dispatch]);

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
    <div className={styles.resultPage}>
      <SurveyResultHeader
        surveyName={surveyDetail?.svTitle ?? "설문명"}
        field={surveyQuestions?.[0]?.ptTitle ?? "분야명"}
        totalRespondents={totalRespondents}
      />

      <div className={styles.resultList}>
        {statQuestions.map((question, idx) => (
          <SurveyResultItem
            key={idx}
            question={question}
            totalRespondents={totalRespondents}
          />
        ))}
        {textQuestions.length > 0 && (
          <div className={styles.resultItem}>
            {textQuestions.map((question, idx) => (
              <div key={idx} className={styles.textQuestionGroup}>
                <p className={styles.resultItemTitle}>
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
