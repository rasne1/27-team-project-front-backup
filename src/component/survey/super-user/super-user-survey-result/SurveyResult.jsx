import "./SurveyResult.css";
import SurveyResultHeader from "./SurveyResultHeader.jsx";
import SurveyResultItem from "./SurveyResultItem.jsx";

const surveyData = {
  surveyName: "2026년 하반기 교육 수요 조사",
  field: "A",
  totalResponse: 100,
  questions: [
    {
      id: 1,
      type: "척도형",
      text: "얼마나 만족하십니까?",
      answers: [
        { label: "매우 불만족", count: 5 },
        { label: "불만족", count: 20 },
        { label: "보통", count: 30 },
        { label: "만족", count: 25 },
        { label: "매우 만족", count: 20 },
      ],
    },
    {
      id: 2,
      type: "선택형",
      text: "듣고 싶은 과목?(복수 선택 가능)",
      answers: [
        { label: "Java", count: 10 },
        { label: "Spring", count: 40 },
        { label: "React", count: 60 },
        { label: "DB", count: 50 },
        { label: "Frontend", count: 40 },
      ],
    },
    {
      id: 3,
      type: "입력형",
      text: "자유롭게 듣고 싶은 과목을 작성해주세요",
      answers: Array.from({ length: 20 }, (_, i) => `답변${i + 1}`),
    },
  ],
};

const SurveyResult = () => {
  const { surveyName, field, totalResponse, questions } = surveyData;

  return (
    <div className="result-page">
      <SurveyResultHeader
        surveyName={surveyName}
        field={field}
        totalRespondents={totalResponse}
      />
      <div className="result-list">
        {questions.map((question, idx) => (
          <SurveyResultItem
            key={question.id}
            question={question}
            questionNumber={idx + 1}
            totalRespondents={totalResponse}
          />
        ))}
      </div>
    </div>
  );
};

export default SurveyResult;
