import BarChart from "./BarChart.jsx";
import InputAnswerList from "./InputAnswerList.jsx";

const SurveyResultItem = ({ question, questionNumber, totalRespondents }) => {
  const { type, text, answers } = question;

  return (
    <div className="result-item">
      <p className="result-item-title">
        Q{questionNumber}({type}) {text}
      </p>

      {(type === "척도형" || type === "선택형") && (
        <BarChart answers={answers} totalRespondents={totalRespondents} />
      )}

      {type === "입력형" && (
        <InputAnswerList answers={answers} />
      )}
    </div>
  );
};

export default SurveyResultItem;
