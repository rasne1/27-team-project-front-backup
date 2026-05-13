import { useState } from "react";
import "./css/index.css";
import AnswerContent from "./AnswerContent";

const Main = () => {
  const [satisfaction, setSatisfaction] = useState("만족");
  const [answer, setAnswer] = useState("");

  return (
    <div className="survey-answer-wrapper">
      <h2 className="page-title">설문 응답</h2>

      <AnswerContent
        satisfaction={satisfaction}
        setSatisfaction={setSatisfaction}
        answer={answer}
        setAnswer={setAnswer}
      />
    </div>
  );
};

export default Main;
