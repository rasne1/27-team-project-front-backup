import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { surveyThunks } from "../../../../toolkit/slices/surveySlice";
import PreviewHeader from "./SurveyPreviewHeader";
import PreviewParticipationTable from "./SurveyPreviewParticipationTable";
import PreviewSectionList from "./SurveyPreviewSectionList";
import styles from "./css/surveyPreview.module.css";

const SurveyPreviewMain = () => {
  const dispatch = useDispatch();
  const { svId } = useParams();

  const [comparesvId1, setComparesvId1] = useState(null);
  const [comparesvId2, setComparesvId2] = useState(null);

  const {
    surveyDetail,
    surveyQuestions,
    surveyStat,
    surveyTextAnswer,
    surveyPreviewParticipation,
    allSurveys,
    surveyCompareStat1,
    surveyCompareStat2,
    surveyCompareTextAnswer1,
    surveyCompareTextAnswer2,
  } = useSelector((state) => state.survey);

  useEffect(() => {
    dispatch(surveyThunks.getSurveyDetail(svId));
    dispatch(surveyThunks.getSurveyQuestions(svId));
    dispatch(surveyThunks.getSurveyPreviewStat(svId));
    dispatch(surveyThunks.getSurveyPreviewTextAnswer(svId));
    dispatch(surveyThunks.getSurveyPreviewParticipation(svId));
    dispatch(surveyThunks.getAllSurveys());
  }, [dispatch, svId]);

  const autoMatchedIds = useMemo(() => {
    if (!surveyDetail || !allSurveys?.length)
      return { prev1: null, prev2: null };

    const removeYear = (title) =>
      (title ?? "").replace(/\d{4}년?\s*/g, "").trim();

    const currentYear = new Date(surveyDetail.svStartDate).getFullYear();
    const currentNormalized = removeYear(surveyDetail.svTitle);

    const findByYear = (year) =>
      allSurveys.find((sv) => {
        if (sv.svId === svId) return false;
        const svYear = new Date(sv.svStartDate).getFullYear();
        return svYear === year && removeYear(sv.svTitle) === currentNormalized;
      })?.svId ?? null;

    return {
      prev1: findByYear(currentYear - 1),
      prev2: findByYear(currentYear - 2),
    };
  }, [surveyDetail, allSurveys, svId]);

  useEffect(() => {
    if (autoMatchedIds.prev1) setComparesvId1(autoMatchedIds.prev1);
    if (autoMatchedIds.prev2) setComparesvId2(autoMatchedIds.prev2);
  }, [autoMatchedIds]);

  useEffect(() => {
    if (comparesvId1) {
      dispatch(surveyThunks.getSurveyCompareStat1(comparesvId1));
      dispatch(surveyThunks.getSurveyCompareTextAnswer1(comparesvId1));
    }
  }, [comparesvId1, dispatch]);

  useEffect(() => {
    if (comparesvId2) {
      dispatch(surveyThunks.getSurveyCompareStat2(comparesvId2));
      dispatch(surveyThunks.getSurveyCompareTextAnswer2(comparesvId2));
    }
  }, [comparesvId2, dispatch]);

  const groupedSections = useMemo(() => {
    const grouped = {};

    (surveyQuestions ?? []).forEach((question, index) => {
      const partKey = question.ptTitle || `section-${index}`;
      const questionContent = question.qstContent || question.qofContent || "";
      const optionContent = question.optContent || "";

      if (!grouped[partKey]) {
        grouped[partKey] = {
          id: partKey,
          title: question.ptTitle ?? "기본 분야",
          questions: [],
        };
      }

      const exists = grouped[partKey].questions.find(
        (item) => item.qstContent === questionContent,
      );

      if (!exists) {
        grouped[partKey].questions.push({
          qstContent: questionContent,
          envId: question.envId,
          options: [],
        });
      }

      const targetQuestion = grouped[partKey].questions.find(
        (item) => item.qstContent === questionContent,
      );

      if (optionContent) {
        targetQuestion.options.push(optionContent);
      }
    });

    return Object.values(grouped);
  }, [surveyQuestions]);

  const participationData = surveyPreviewParticipation ?? {
    totalTarget: 0,
    completedCount: 0,
    participationRate: 0,
  };

  return (
    <div className={styles.surveyPreviewWrapper}>
      <div className={styles.previewPage}>
        <PreviewHeader surveyDetail={surveyDetail} />

        <PreviewParticipationTable participationData={participationData} />

        <section className={styles.previewSectionArea}>
          <div className={styles.previewSectionTitle}>비교 설문 선택</div>
          <div className={styles.compareSelectArea}>
            <label>비교 설문: </label>
            <select
              value={comparesvId1 ?? ""}
              onChange={(e) => setComparesvId1(e.target.value || null)}
            >
              <option value="">선택 안함</option>
              {(allSurveys ?? [])
                .filter((sv) => sv.svId !== svId)
                .map((sv) => (
                  <option key={sv.svId} value={sv.svId}>
                    {sv.svTitle}
                    {autoMatchedIds.prev1 === sv.svId ? "" : ""}
                  </option>
                ))}
            </select>

            <label>비교 설문: </label>
            <select
              value={comparesvId2 ?? ""}
              onChange={(e) => setComparesvId2(e.target.value || null)}
            >
              <option value="">선택 안함</option>
              {(allSurveys ?? [])
                .filter((sv) => sv.svId !== svId)
                .map((sv) => (
                  <option key={sv.svId} value={sv.svId}>
                    {sv.svTitle}
                    {autoMatchedIds.prev2 === sv.svId ? "" : ""}
                  </option>
                ))}
            </select>
          </div>
        </section>

        <PreviewSectionList
          key={svId}
          sections={groupedSections}
          surveyStat={surveyStat}
          surveyTextAnswer={surveyTextAnswer}
          surveyCompareStat1={surveyCompareStat1}
          surveyCompareStat2={surveyCompareStat2}
          surveyCompareTextAnswer1={surveyCompareTextAnswer1}
          surveyCompareTextAnswer2={surveyCompareTextAnswer2}
          comparesvId1={comparesvId1}
          comparesvId2={comparesvId2}
          surveys={allSurveys}
          surveyDetail={surveyDetail}
        />
      </div>
    </div>
  );
};

export default SurveyPreviewMain;
