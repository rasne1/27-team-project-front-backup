import styles from "./css/surveyPreview.module.css";
import BarChart from "../super-user-survey-result/BarChart";
import PreviewTextAnswerBox from "./SurveyPreviewTextAnswerBox";
import SurveyPreviewFieldAndResult1 from "./SurveyPreviewFieldAndResult1.jsx";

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
      <div className={styles.previewSectionTitle}>
        {`수요 설문 분야 ${sectionIndex + 1} 조사 결과`}
      </div>

      <div className={styles.previewSectionSubTitle}>{section.title}</div>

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
                  {question.qstContent}
                </div>
              </div>

              {!isInputType && chartAnswers.length > 0 && (
                <div className={styles.previewChartArea}>
                  <BarChart answers={chartAnswers} />
                </div>
              )}

              {!isInputType && (
                <table
                  className={`${styles.previewTable} ${styles.questionResultTable}`}
                >
                  <thead>
                    <tr>
                      <th>선택지</th>
                      <th>응답 수</th>
                    </tr>
                  </thead>

                  <tbody>
                    {validQuestionStat.map((item, idx) => (
                      <tr key={`${item.optContent}-${idx}`}>
                        <td>{item.optContent}</td>

                        <td>{item.answCount}</td>
                      </tr>
                    ))}

                    <tr>
                      <td>합계</td>

                      <td>{totalCount}</td>
                    </tr>
                  </tbody>
                </table>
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
