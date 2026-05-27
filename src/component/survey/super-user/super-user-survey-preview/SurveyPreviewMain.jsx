import { useEffect, useMemo } from "react";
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

  console.log("svId =", svId);

  const {
    surveyDetail,
    surveyQuestions,
    surveyStat,
    surveyTextAnswer,
    surveyPreviewParticipation,
  } = useSelector((state) => state.survey);

  useEffect(() => {
    dispatch(surveyThunks.getSurveyDetail(svId));
    dispatch(surveyThunks.getSurveyQuestions(svId));
    dispatch(surveyThunks.getSurveyPreviewStat(svId));
    dispatch(surveyThunks.getSurveyPreviewTextAnswer(svId));
    dispatch(surveyThunks.getSurveyPreviewParticipation(svId));
    // dispatch(surveyThunks.getSurveyCompareStat(svId));
    // dispatch(surveyThunks.getSurveyCompareRanking(svId));
  }, [dispatch, svId]);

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

  if (surveyDetail && surveyDetail.svState && surveyDetail.svState !== "완료") {
    return (
      <div className={styles.previewPage}>
        <div className={styles.previewSectionArea}>
          완료된 설문만 보고서 미리보기를 확인할 수 있습니다.
        </div>
      </div>
    );
  }

  return (
    <div className={styles.surveyPreviewWrapper}>
      <div className={styles.previewPage}>
        <PreviewHeader surveyDetail={surveyDetail} />

        <PreviewParticipationTable participationData={participationData} />

        <PreviewSectionList
          key={svId}
          sections={groupedSections}
          surveyStat={surveyStat}
          surveyTextAnswer={surveyTextAnswer}
        />
      </div>
    </div>
  );
};

export default SurveyPreviewMain;
