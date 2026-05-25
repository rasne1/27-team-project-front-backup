import styles from "./css/surveyPreview.module.css";

const scoreMap = {
  "매우 불만족": 1,
  불만족: 2,
  보통: 3,
  만족: 4,
  "매우 만족": 5,
};

const questionConfig = [
  {
    title: "종합 만족도",
    question: "제공된 시스템의 전반적인 반응 속도에 만족하십니까?",
  },

  {
    title: "직무 활용도",
    question: "UI/UX 디자인 및 화면 배치가 직관적이라고 생각하십니까?",
  },

  {
    title: "생산성 향상",
    question: "기능의 안내 문구나 에러 메시지는 이해하기 쉬우셨습니까?",
  },

  {
    title: "수요 반영",
    question: "주로 어떤 디바이스(기기)를 통해 이 시스템에 접속하십니까?",
  },

  {
    title: "지속적 참여",
    question: "시스템을 주로 활용하는 일주일 중 빈도는 어떻게 되십니까?",
  },

  {
    title: "전반적 만족도",
    question: "이 시스템을 알게 된 주된 경로를 선택해 주세요.",
  },
];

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
          <th rowSpan="2">구분</th>

          <th rowSpan="2">종합 만족도</th>

          <th colSpan="2">훈련효과</th>

          <th>훈련 운영</th>

          <th rowSpan="2">지속적 참여</th>

          <th rowSpan="2">전반적 만족도</th>
        </tr>

        <tr>
          <th>직무 활용도</th>

          <th>생산성 향상</th>

          <th>수요 반영</th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td>훈련기관</td>

          {questionConfig.map((item) => (
            <td key={item.question}>{calculateAverage(item.question)}</td>
          ))}
        </tr>

        {compareData && (
          <>
            <tr>
              <td>{compareData.previousYear}년 전체</td>

              {questionConfig.map((item) => (
                <td key={item.question}>
                  {compareData?.[item.question] ?? "-"}
                </td>
              ))}
            </tr>

            <tr>
              <td>GAP</td>

              {questionConfig.map((item) => {
                const current = Number(calculateAverage(item.question));

                const compare = Number(compareData?.[item.question]);

                const gap =
                  Number.isNaN(current) || Number.isNaN(compare)
                    ? null
                    : current - compare;

                return (
                  <td key={item.question} className={getGapStyle(gap)}>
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
