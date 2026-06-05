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

    if (!score) {
      return;
    }

    const count = Number(row.answCount ?? 0);

    totalScore += score * count;
    totalCount += count;
  });

  if (totalCount === 0) {
    return "-";
  }

  return (totalScore / totalCount).toFixed(2);
};

const PreviewSection = ({
  section,
  sectionIndex,
  surveyStat,
  surveyTextAnswer,
}) => {
  const sectionStat = (surveyStat ?? []).filter(
    (row) => row.ptTitle === section.title,
  );

  const textAnswers = (surveyTextAnswer ?? []).filter(
    (row) => row.ptTitle === section.title,
  );

  return (
    <section className={styles.previewSectionArea}>
      <div
        className={styles.previewSectionTitle}
      >{`${section.title} 조사 결과`}</div>

      <SurveyPreviewFieldAndResult1
        sectionStat={sectionStat}
        questions={section.questions}
        compareData={{
          previousYear: 2025,

          "제공된 시스템의 전반적인 반응 속도에 만족하십니까?": 4.67,

          "UI/UX 디자인 및 화면 배치가 직관적이라고 생각하십니까?": 4.52,

          "기능의 안내 문구나 에러 메시지는 이해하기 쉬우셨습니까?": 4.61,
        }}
        // compareData={surveyCompareStat}
      />

      <div className={styles.questionCardList}>
        {section.questions.map((question, index) => {
          const questionStat = sectionStat.filter(
            (row) => row.qstContent === question.qstContent,
          );

          const chartAnswers = questionStat
            .filter((row) => row.optContent)
            .map((row) => ({
              label: row.optContent,
              count: Number(row.answCount ?? 0),
            }));

          const questionTextAnswers = textAnswers.filter(
            (row) => row.qstContent === question.qstContent,
          );

          const totalCount = questionStat.reduce(
            (acc, row) => acc + Number(row.answCount ?? 0),
            0,
          );

          const isInputType = String(question.envId) === "050200";

          const hasValidTextAnswer = questionTextAnswers.some(
            (item) => item.answContent && item.answContent.trim() !== "",
          );

          const validQuestionStat = questionStat.filter(
            (item) => item.optContent,
          );

          if (isInputType && !hasValidTextAnswer) {
            return null;
          }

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

              {!isInputType && chartAnswers.length > 0 && (
                <div className={styles.previewChartArea}>
                  <BarChart answers={chartAnswers} />
                </div>
              )}

              {isInputType && (
                <PreviewTextAnswerBox textAnswers={questionTextAnswers} />
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default PreviewSection;
