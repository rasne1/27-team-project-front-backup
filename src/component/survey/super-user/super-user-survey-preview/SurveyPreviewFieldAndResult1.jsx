import styles from "./css/surveyPreview.module.css";

const scoreMap = {
  "매우 불만족": 1,
  불만족: 2,
  보통: 3,
  만족: 4,
  "매우 만족": 5,
};

const SurveyPreviewFieldAndResult1 = ({
  sectionStat,
  questions,
  compareData,
}) => {
  const calculateAverage = (questionTitle) => {
    const targetRows = (sectionStat ?? []).filter(
      (row) => row.qstContent === questionTitle,
    );

    if (targetRows.length === 0) {
      return "-";
    }

    let totalScore = 0;
    let totalCount = 0;

    targetRows.forEach((row) => {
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

  const getGapStyle = (value) => {
    if (value > 0) {
      return styles.gapUp;
    }

    if (value < 0) {
      return styles.gapDown;
    }

    return "";
  };

  return (
    <table className={`${styles.previewTable} ${styles.resultSummaryTable}`}>
      <thead>
        <tr>
          <th>구분</th>

          {questions?.map((question, index) => (
            <th key={question.qstContent}>Q{index + 1}</th>
          ))}
        </tr>
      </thead>

      <tbody>
        <tr>
          <td>훈련기관</td>

          {questions?.map((question) => (
            <td key={question.qstContent}>
              {calculateAverage(question.qstContent)}
            </td>
          ))}
        </tr>

        {compareData && (
          <>
            <tr>
              <td>{compareData.previousYear}년 전체</td>

              {questions?.map((question) => (
                <td key={question.qstContent}>
                  {compareData?.[question.qstContent] ?? "-"}
                </td>
              ))}
            </tr>

            <tr>
              <td>GAP</td>

              {questions?.map((question) => {
                const current = Number(calculateAverage(question.qstContent));

                const compare = Number(compareData?.[question.qstContent]);

                const gap =
                  Number.isNaN(current) || Number.isNaN(compare)
                    ? null
                    : current - compare;

                return (
                  <td key={question.qstContent} className={getGapStyle(gap)}>
                    {gap === null ? "-" : gap.toFixed(2)}
                  </td>
                );
              })}
            </tr>
          </>
        )}
      </tbody>
    </table>
  );
};

export default SurveyPreviewFieldAndResult1;
