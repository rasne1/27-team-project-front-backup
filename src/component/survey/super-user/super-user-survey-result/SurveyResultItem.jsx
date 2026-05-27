import BarChart from "./BarChart.jsx";
import InputAnswerList from "./InputAnswerList.jsx";
import styles from "./SurveyResult.module.css";

const envTypeMap = {
  "050100": "척도형",
  "050300": "선택형",
};

const SurveyResultItem = ({ question, totalRespondents }) => {
  const { type, qstContent, envId, options, answers } = question;

  return (
    <div className={styles.resultItem}>
      <p className={styles.resultItemTitle}>
        {type === "stat"
          ? `(${envTypeMap[envId] ?? envId}) ${qstContent}`
          : `(입력형) ${qstContent}`}
      </p>

      {type === "stat" && options?.length > 0 && (
        <BarChart answers={options} totalRespondents={totalRespondents} />
      )}

      {type === "text" && <InputAnswerList answers={answers ?? []} />}
    </div>
  );
};

export default SurveyResultItem;
