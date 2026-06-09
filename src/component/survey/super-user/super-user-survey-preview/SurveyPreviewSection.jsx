import styles from "./css/surveyPreview.module.css";
import BarChart from "../super-user-survey-result/BarChart";
import PreviewTextAnswerBox from "./SurveyPreviewTextAnswerBox";
import SurveyPreviewFieldAndResult1 from "./SurveyPreviewFieldAndResult1.jsx";

const scoreMap = {
  "매우 불만족": 1,
  불만족: 2,
  보통: 3,
  만족: 4,
  "매우 만족": 5,
};

const calculateAverage = (rows) => {
  let totalScore = 0;
  let totalCount = 0;

  rows.forEach((row) => {
    const score = scoreMap[row.optContent];
    if (!score) return;
    const count = Number(row.answCount ?? 0);
    totalScore += score * count;
    totalCount += count;
  });

  if (totalCount === 0) return "-";
  return (totalScore / totalCount).toFixed(2);
};

const PreviewSection = ({
  section,
  surveyStat,
  surveyTextAnswer,
  surveyCompareStat1,
  surveyCompareStat2,
  surveyCompareTextAnswer1,
  surveyCompareTextAnswer2,
  comparesvId1,
  comparesvId2,
  surveys,
  surveyDetail,
}) => {
  const sectionStat = (surveyStat ?? []).filter(
    (row) => row.ptTitle === section.title,
  );

  const textAnswers = (surveyTextAnswer ?? []).filter(
    (row) => row.ptTitle === section.title,
  );

  const scaleQuestions = section.questions.filter(
    (q) => String(q.envId) === "050100",
  );

  const textQuestions = section.questions.filter(
    (q) => String(q.envId) === "050200",
  );

  const selectQuestions = section.questions.filter(
    (q) => String(q.envId) === "050300",
  );

  const compareData1 = (() => {
    if (!comparesvId1 || !surveyCompareStat1?.length) return null;
    const compareSurvey = (surveys ?? []).find(
      (sv) => sv.svId === comparesvId1,
    );
    const year = compareSurvey
      ? new Date(compareSurvey.svStartDate).getFullYear()
      : "작년";

    const sectionCompare = (surveyCompareStat1 ?? []).filter(
      (row) => row.ptTitle === section.title,
    );

    const result = { previousYear: year };
    scaleQuestions.forEach((q) => {
      const rows = sectionCompare.filter(
        (row) => row.qstContent === q.qstContent,
      );
      result[q.qstContent] = calculateAverage(rows);
    });
    return result;
  })();

  const compareData2 = (() => {
    if (!comparesvId2 || !surveyCompareStat2?.length) return null;
    const compareSurvey = (surveys ?? []).find(
      (sv) => sv.svId === comparesvId2,
    );
    const year = compareSurvey
      ? new Date(compareSurvey.svStartDate).getFullYear()
      : "재작년";

    const sectionCompare = (surveyCompareStat2 ?? []).filter(
      (row) => row.ptTitle === section.title,
    );

    const result = { previousYear: year };
    scaleQuestions.forEach((q) => {
      const rows = sectionCompare.filter(
        (row) => row.qstContent === q.qstContent,
      );
      result[q.qstContent] = calculateAverage(rows);
    });
    return result;
  })();

  const compareTextAnswers1 = (surveyCompareTextAnswer1 ?? []).filter(
    (row) => row.ptTitle === section.title,
  );

  const compareTextAnswers2 = (surveyCompareTextAnswer2 ?? []).filter(
    (row) => row.ptTitle === section.title,
  );
  const currentYear = surveyDetail?.svStartDate
    ? new Date(surveyDetail.svStartDate).getFullYear()
    : "올해";

  const compareYear1 = comparesvId1
    ? new Date(
        (surveys ?? []).find((sv) => sv.svId === comparesvId1)?.svStartDate,
      ).getFullYear()
    : null;

  const compareYear2 = comparesvId2
    ? new Date(
        (surveys ?? []).find((sv) => sv.svId === comparesvId2)?.svStartDate,
      ).getFullYear()
    : null;

  const buildDatasets = (currentAnswers, question) => {
    const ds = [
      { name: `${currentYear}`, color: "#3b82f6", answers: currentAnswers },
    ];

    if (comparesvId1 && surveyCompareStat1?.length) {
      const sectionCompare1 = surveyCompareStat1.filter(
        (r) => r.ptTitle === section.title,
      );
      const answers1 = sectionCompare1
        .filter((r) => r.qstContent === question.qstContent && r.optContent)
        .map((r) => ({ label: r.optContent, count: Number(r.answCount ?? 0) }));
      if (answers1.length)
        ds.push({
          name: `${compareYear1}년`,
          color: "#60a5fa",
          answers: answers1,
        });
    }

    if (comparesvId2 && surveyCompareStat2?.length) {
      const sectionCompare2 = surveyCompareStat2.filter(
        (r) => r.ptTitle === section.title,
      );
      const answers2 = sectionCompare2
        .filter((r) => r.qstContent === question.qstContent && r.optContent)
        .map((r) => ({ label: r.optContent, count: Number(r.answCount ?? 0) }));
      if (answers2.length)
        ds.push({
          name: `${compareYear2}년`,
          color: "#bfdbfe",
          answers: answers2,
        });
    }

    return ds;
  };
  return (
    <section className={styles.previewSectionArea}>
      <div className={styles.previewSectionTitle}>{section.title}</div>

      <SurveyPreviewFieldAndResult1
        sectionStat={sectionStat}
        questions={scaleQuestions}
        compareData1={compareData1}
        compareData2={compareData2}
      />

      <div className={styles.questionCardList}>
        {scaleQuestions.map((question, index) => {
          const questionStat = sectionStat.filter(
            (row) => row.qstContent === question.qstContent,
          );

          const chartAnswers = questionStat
            .filter((row) => row.optContent)
            .map((row) => ({
              label: row.optContent,
              count: Number(row.answCount ?? 0),
            }));

          const totalCount = questionStat.reduce(
            (acc, row) => acc + Number(row.answCount ?? 0),
            0,
          );

          return (
            <div
              key={`${question.qstContent}-${index}`}
              className={styles.questionCard}
            >
              <div className={styles.questionCardHeader}>
                <div className={styles.questionTitle}>
                  {index + 1}. {question.qstContent}
                </div>
                <div className={styles.questionMeta}>
                  <span className={styles.questionBadge}>
                    응답자 {totalCount}명
                  </span>
                  <span className={styles.questionBadge}>
                    평균점수 {calculateAverage(questionStat)}점
                  </span>
                </div>
              </div>
              {chartAnswers.length > 0 && (
                <div className={styles.previewChartArea}>
                  <BarChart datasets={buildDatasets(chartAnswers, question)} />
                </div>
              )}
            </div>
          );
        })}
        {selectQuestions.map((question, index) => {
          const questionStat = sectionStat.filter(
            (row) => row.qstContent === question.qstContent,
          );
          const chartAnswers = questionStat
            .filter((row) => row.optContent)
            .map((row) => ({
              label: row.optContent,
              count: Number(row.answCount ?? 0),
            }));
          const totalCount = questionStat.reduce(
            (acc, row) => acc + Number(row.answCount ?? 0),
            0,
          );

          return (
            <div
              key={`${question.qstContent}-${index}`}
              className={styles.questionCard}
            >
              <div className={styles.questionCardHeader}>
                <div className={styles.questionTitle}>
                  {scaleQuestions.length + index + 1}. {question.qstContent}
                </div>
                <div className={styles.questionMeta}>
                  <span className={styles.questionBadge}>
                    응답자 {totalCount}명
                  </span>
                </div>
              </div>
              {chartAnswers.length > 0 && (
                <div className={styles.previewChartArea}>
                  <BarChart datasets={buildDatasets(chartAnswers, question)} />
                </div>
              )}
            </div>
          );
        })}
        {comparesvId1 && compareTextAnswers1.length > 0 && (
          <PreviewTextAnswerBox
            textAnswers={compareTextAnswers1}
            label="비교 설문 1 입력형 답변"
          />
        )}
        {comparesvId2 && compareTextAnswers2.length > 0 && (
          <PreviewTextAnswerBox
            textAnswers={compareTextAnswers2}
            label="비교 설문 2 입력형 답변"
          />
        )}{" "}
      </div>
      {textQuestions.length > 0 && (
        <PreviewTextAnswerBox
          textAnswers={textAnswers.filter((row) =>
            textQuestions.some((q) => q.qstContent === row.qstContent),
          )}
        />
      )}
    </section>
  );
};

export default PreviewSection;
