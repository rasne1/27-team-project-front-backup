import ButtonArea from "./ButtonArea";
import QuestionCard from "./QuestionCard";
import SurveyHeader from "./SurveyHeader";
import TextCard from "./TextCard";

const AnswerContent = ({
  satisfaction,
  setSatisfaction,
  answer,
  setAnswer,
}) => {
  return (
    <section className="answer-content">
      <h3 className="section-title">설문 응답</h3>
      <SurveyHeader />
      <div className="progress-bar">
        <div className="progress-fill"></div>
      </div>
      <QuestionCard
        satisfaction={satisfaction}
        setSatisfaction={setSatisfaction}
      />
      <TextCard answer={answer} setAnswer={setAnswer} />
      <div className="info-box">
        <div className="info-icon">i</div>
        <p>각 응답을 선택/입력 할때마다 자동 임시 저장됩니다.</p>
      </div>
      <ButtonArea />
    </section>
  );
};

export default AnswerContent;
