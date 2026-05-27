import styles from "./css/surveyPreview.module.css";

const envTypeMap = {
  "050100": "척도형",
  "050200": "입력형",
  "050300": "선택형",
};

const PreviewQuestionTable = ({ questions, sectionStat }) => {
  const calculateTotalAnswerCount = (questionTitle) => {
    return sectionStat
      .filter((row) => row.qstContent === questionTitle)
      .reduce((acc, row) => acc + Number(row.answCount ?? 0), 0);
  };

  return (
    <table className={styles.previewTable}>
      <thead>
        <tr>
          <th>질문 유형</th>
          <th>질문</th>
          <th>응답 수</th>
        </tr>
      </thead>

      <tbody>
        {questions.map((question, index) => (
          <tr key={`${question.qstContent}-${index}`}>
            <td>{envTypeMap[String(question.envId)] ?? question.envId}</td>

            <td>{question.qstContent}</td>

            <td>{calculateTotalAnswerCount(question.qstContent)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default PreviewQuestionTable;
