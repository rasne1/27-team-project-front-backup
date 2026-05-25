import styles from "./css/surveyPreview.module.css";

const SurveyPreviewFieldAndResult2 = ({
  sectionStat,
  questions,
  compareRankingData,
}) => {
  const rankingQuestion = (questions ?? []).find(
    (question) => String(question.envId) === "050300",
  );

  if (!rankingQuestion) {
    return null;
  }

  const rankingRows = (sectionStat ?? []).filter(
    (row) => row.qstContent === rankingQuestion.qstContent,
  );

  const rankingData = {};

  rankingRows.forEach((row) => {
    const optionName = row.optContent;

    if (!optionName) {
      return;
    }

    if (!rankingData[optionName]) {
      rankingData[optionName] = 0;
    }

    rankingData[optionName] += Number(row.answCount ?? 0);
  });

  const sortedRanking = Object.entries(rankingData)
    .map(([name, count]) => ({
      name,
      count,
    }))
    .sort((a, b) => b.count - a.count);

  return (
    <table className={`${styles.previewTable} ${styles.rankingTable}`}>
      <thead>
        <tr>
          <th>순번</th>

          <th>선택지</th>

          <th>응답 수</th>
        </tr>
      </thead>

      <tbody>
        {sortedRanking.map((item, index) => (
          <tr key={item.name}>
            <td>{index + 1}</td>

            <td>{item.name}</td>

            <td>{item.count}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default SurveyPreviewFieldAndResult2;
