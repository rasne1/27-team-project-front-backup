import { useState } from "react";
// import { useParams } from "react-router-dom";
import "./css/surveyMainModal.css";
import SurveyHeader from "./SurveyHeader";
import SurveyProgressArea from "./SurveyProgressArea";
import QuestionCard from "./QuestionCard";
import ButtonArea from "./ButtonArea";

const surveyData = {
  svId: "SV-20260514-000002",
  title: "2026 서비스 만족도 조사",
  subtitle: "고객 경험 향상을 위한 서비스 만족도 조사",
  overview:
    "본 설문은 서비스 이용 경험과 개선 의견을 수집하기 위한 조사입니다. 모든 응답은 서비스 품질 개선을 위한 자료로 활용됩니다.",
  sections: [
    {
      sectionId: "SEC-001",
      title: "회사 전반에 대한 설문",
      questions: [
        {
          questionId: "Q-001",
          number: 10,
          type: "SCALE",
          content: "우리 회사의 전반적인 업무 환경에 대해 어떻게 생각하십니까?",
          options: ["매우 만족", "만족", "보통", "불만족", "매우 불만족"],
        },
        {
          questionId: "Q-002",
          number: 11,
          type: "TEXT",
          content: "회사 업무 환경에서 가장 개선되었으면 하는 점은 무엇인가요?",
          placeholder: "응답을 입력해주세요",
        },
      ],
    },
  ],
};

const SurveyMain = () => {
  // const { svId } = useParams();

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});

  const allQuestions = surveyData.sections.flatMap((section) =>
    section.questions.map((question) => ({
      ...question,
      sectionTitle: section.title,
    })),
  );

  const currentQuestion = allQuestions[currentQuestionIndex];

  const totalCount = allQuestions.length;
  const currentNumber = currentQuestionIndex + 1;
  const progressPercent = Math.round((currentNumber / totalCount) * 100);

  const onAnswerChangeHandler = (questionId, value) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: value,
    }));

    // 나중에 여기에서 자동 임시저장 API 호출 가능
    // saveTemporaryAnswer(questionId, value);
  };

  const onPrevClickHandler = () => {
    if (currentQuestionIndex === 0) {
      return;
    }

    setCurrentQuestionIndex((prev) => prev - 1);
  };

  const onNextClickHandler = () => {
    if (currentQuestionIndex >= totalCount - 1) {
      return;
    }

    setCurrentQuestionIndex((prev) => prev + 1);
  };

  const onSubmitClickHandler = () => {
    console.log("제출할 답변:", answers);
    alert("설문이 제출되었습니다.");
  };

  return (
    <div className="survey-response-wrapper">
      <h2 className="page-title">설문 응답</h2>

      <SurveyHeader surveyData={surveyData} currentQuestion={currentQuestion} />

      <SurveyProgressArea
        currentNumber={currentNumber}
        totalCount={totalCount}
        progressPercent={progressPercent}
      />
      <QuestionCard
        currentQuestion={currentQuestion}
        answers={answers}
        onAnswerChange={onAnswerChangeHandler}
      />

      <div className="save-notice">
        각 응답은 선택/입력할 때마다 자동 임시 저장됩니다.
      </div>

      <ButtonArea
        onPrevClick={onPrevClickHandler}
        currentQuestionIndex={currentQuestionIndex}
        onNextClick={onNextClickHandler}
        totalCount={totalCount}
        onSubmitClick={onSubmitClickHandler}
      />
    </div>
  );
};

export default SurveyMain;
