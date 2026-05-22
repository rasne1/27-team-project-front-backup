import BarChart from "./BarChart.jsx";
import InputAnswerList from "./InputAnswerList.jsx";

const envTypeMap = {
  "0101": "척도형",
  "0103": "선택형",
};

const SurveyResultItem = ({ question, totalRespondents }) => {
  const { type, qstContent, envId, options, answers } = question;

  return (
    <div className="result-item">
      <p className="result-item-title">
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
