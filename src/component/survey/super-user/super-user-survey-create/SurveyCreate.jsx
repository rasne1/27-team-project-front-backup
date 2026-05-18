import { useState } from "react";
import "./css/surveyCreate.css";
import SurveyBasicCard from "./SurveyBasicCard";
import SurveyQuestionHeader from "./SurveyQuestionHeader";
import SurveyList from "./SurveyList";
import BottomButtonArea from "./BottomButtonArea";

const createQuestion = (questionType = "척도형") => ({
  id: crypto.randomUUID(),
  type: questionType,
  content: "",
  scaleCount: 5,
  scaleLabel: "매우 불만족 - 매우 만족",
  answerType: "장문형",
  options: ["", "", ""],
});

const createSection = (sectionIndex) => ({
  id: crypto.randomUUID(),
  sectionName: `분야 ${sectionIndex}`,
  questions: [createQuestion("척도형")],
});

const SurveyCreateMain = () => {
  const [surveyData, setSurveyData] = useState({
    title: "2026 설문 조사",
    subtitle: "직원 복지 만족도 및 개선 의견 조사",
    overview:
      "직원 복지 제도 및 근무 환경에 대한 만족도와 개선 의견을 수집하여 더 나은 조직 문화를 만들기 위한 기초 자료로 활용하고자 합니다.",
    startDate: "2026-05-08",
    endDate: "2026-06-09",
    expectedCompletionTime: 20,
    sections: [
      {
        id: crypto.randomUUID(),
        sectionName: "복지 제도",
        questions: [
          {
            id: crypto.randomUUID(),
            type: "척도형",
            content: "현재 제공되는 복지 제도에 얼마나 만족하십니까?",
            scaleCount: 5,
            scaleLabel: "매우 불만족 - 매우 만족",
            answerType: "장문형",
            options: [],
          },
          {
            id: crypto.randomUUID(),
            type: "입력형",
            content: "원하는 복지 제도가 있다면 자유롭게 작성해주세요",
            scaleCount: 5,
            scaleLabel: "",
            answerType: "장문형",
            options: [],
          },
        ],
      },
      {
        id: crypto.randomUUID(),
        sectionName: "근무 환경",
        questions: [
          {
            id: crypto.randomUUID(),
            type: "선택형",
            content: "복지 제도 중 가장 중요하게 생각하는 항목은 무엇입니까?",
            scaleCount: 5,
            scaleLabel: "",
            answerType: "장문형",
            options: [
              "건강 지원 프로그램",
              "자기계발 지원",
              "유연 근무제",
              "기타",
            ],
          },
        ],
      },
    ],
  });

  const onBasicInfoChange = (field, value) => {
    setSurveyData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const onAddSection = () => {
    setSurveyData((prev) => ({
      ...prev,
      sections: [...prev.sections, createSection(prev.sections.length + 1)],
    }));
  };

  const onSectionNameChange = (sectionId, value) => {
    setSurveyData((prev) => ({
      ...prev,
      sections: prev.sections.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              sectionName: value,
            }
          : section,
      ),
    }));
  };

  const onAddQuestion = (sectionId) => {
    setSurveyData((prev) => ({
      ...prev,
      sections: prev.sections.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              questions: [...section.questions, createQuestion("척도형")],
            }
          : section,
      ),
    }));
  };

  const onQuestionChange = (sectionId, questionId, field, value) => {
    setSurveyData((prev) => ({
      ...prev,
      sections: prev.sections.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              questions: section.questions.map((question) =>
                question.id === questionId
                  ? {
                      ...question,
                      [field]: value,
                    }
                  : question,
              ),
            }
          : section,
      ),
    }));
  };

  const onQuestionTypeChange = (sectionId, questionId, newType) => {
    setSurveyData((prev) => ({
      ...prev,
      sections: prev.sections.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              questions: section.questions.map((question) => {
                if (question.id !== questionId) {
                  return question;
                }

                if (newType === "척도형") {
                  return {
                    ...question,
                    type: "척도형",
                    scaleCount: 5,
                    scaleLabel: "매우 불만족 - 매우 만족",
                    answerType: "장문형",
                    options: [],
                  };
                }

                if (newType === "입력형") {
                  return {
                    ...question,
                    type: "입력형",
                    answerType: "장문형",
                    scaleLabel: "",
                    options: [],
                  };
                }

                return {
                  ...question,
                  type: "선택형",
                  scaleLabel: "",
                  options: ["", "", ""],
                };
              }),
            }
          : section,
      ),
    }));
  };

  const onAddOption = (sectionId, questionId) => {
    setSurveyData((prev) => ({
      ...prev,
      sections: prev.sections.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              questions: section.questions.map((question) =>
                question.id === questionId
                  ? {
                      ...question,
                      options: [...question.options, ""],
                    }
                  : question,
              ),
            }
          : section,
      ),
    }));
  };

  const onOptionChange = (sectionId, questionId, optionIndex, value) => {
    setSurveyData((prev) => ({
      ...prev,
      sections: prev.sections.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              questions: section.questions.map((question) =>
                question.id === questionId
                  ? {
                      ...question,
                      options: question.options.map((option, index) =>
                        index === optionIndex ? value : option,
                      ),
                    }
                  : question,
              ),
            }
          : section,
      ),
    }));
  };

  const onDeleteQuestion = (sectionId, questionId) => {
    setSurveyData((prev) => ({
      ...prev,
      sections: prev.sections.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              questions: section.questions.filter(
                (question) => question.id !== questionId,
              ),
            }
          : section,
      ),
    }));
  };

  const onSaveSurvey = () => {
    console.log("저장할 설문 데이터:", surveyData);
    alert("설문이 저장되었습니다.");
  };

  let questionNumber = 0;

  return (
    <div className="survey-create-wrapper">
      <SurveyBasicCard
        surveyData={surveyData}
        onBasicInfoChange={onBasicInfoChange}
      />

      <SurveyQuestionHeader
        onAddSection={onAddSection}
        onAddQuestion={onAddQuestion}
        surveyData={surveyData}
      />

      <SurveyList
        surveyData={surveyData}
        onSectionNameChange={onSectionNameChange}
        onAddQuestion={onAddQuestion}
        onAddOption={onAddOption}
        questionNumber={questionNumber}
        onQuestionTypeChange={onQuestionTypeChange}
        onQuestionChange={onQuestionChange}
        onDeleteQuestion={onDeleteQuestion}
        onOptionChange={onOptionChange}
      />

      <BottomButtonArea onSaveSurvey={onSaveSurvey} />
    </div>
  );
};

export default SurveyCreateMain;
