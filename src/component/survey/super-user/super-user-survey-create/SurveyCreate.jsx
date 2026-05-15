import { useState } from "react";
import "./SurveyCreate.css";
import SurveyCreateHeader from "./SurveyCreateHeader.jsx";
import SurveyQuestionList from "./SurveyQuestionList.jsx";
import SurveyCreateFooter from "./SurveyCreateFooter.jsx";

const SurveyCreate = () => {
  const [{ surveyInfo, questions }, setSurveyData] = useState({
    surveyInfo: {
      name: " ",
      field: " ",
      startDate: "",
      endDate: "",
      expectedDate: "",
    },
    questions: [
      {
        id: 1,
        type: "척도형",
        text: "",
        scaleCount: 1,
        scaleLabels: [""],
      },
      {
        id: 2,
        type: "입력형",
        text: "",
        answerText: "",
      },
      {
        id: 3,
        type: "선택형",
        text: "",
        options: [],
      },
    ],
  });

  const onSurveyInfoChangeHandler = (field, value) => {
    setSurveyData((prevData) => ({
      ...prevData,
      surveyInfo: { ...prevData.surveyInfo, [field]: value },
    }));
  };

  const onQuestionAddButtonClickHandler = () => {
    const newQuestion = {
      id: Date.now(),
      type: "척도형",
      text: "",
      scaleCount: 1,
      scaleName: "",
      scaleLabels: [""],
    };
    setSurveyData((prevData) => ({
      ...prevData,
      questions: [...prevData.questions, newQuestion],
    }));
    console.log("질문 추가");
  };

  const onQuestionChangeHandler = (id, field, value) => {
    setSurveyData((prevData) => ({
      ...prevData,
      questions: prevData.questions.map((q) =>
        q.id === id ? { ...q, [field]: value } : q,
      ),
    }));
  };

  const onQuestionTypeChangeHandler = (id, newType) => {
    setSurveyData((prevData) => ({
      ...prevData,
      questions: prevData.questions.map((q) => {
        if (q.id !== id) return q;
        const base = { id: q.id, type: newType, text: q.text };
        if (newType === "척도형")
          return { ...base, scaleCount: 1, scaleLabels: [""] };
        if (newType === "입력형") return { ...base, answerText: "" };
        if (newType === "선택형") return { ...base, options: [] };
        return base;
      }),
    }));
  };

  const onScaleCountChangeHandler = (id, newCount) => {
    const count = Number(newCount);
    setSurveyData((prevData) => ({
      ...prevData,
      questions: prevData.questions.map((q) => {
        if (q.id !== id) return q;
        const prevLabels = q.scaleLabels || [];
        const newLabels = Array(count)
          .fill("")
          .map((_, i) => prevLabels[i] || "");
        return { ...q, scaleCount: count, scaleLabels: newLabels };
      }),
    }));
  };

  const onScaleLabelChangeHandler = (id, idx, value) => {
    setSurveyData((prevData) => ({
      ...prevData,
      questions: prevData.questions.map((q) => {
        if (q.id !== id) return q;
        const newLabels = q.scaleLabels.map((label, i) =>
          i === idx ? value : label,
        );
        return { ...q, scaleLabels: newLabels };
      }),
    }));
  };

  const onOptionAddButtonClickHandler = (id) => {
    setSurveyData((prevData) => ({
      ...prevData,
      questions: prevData.questions.map((q) =>
        q.id === id ? { ...q, options: [...q.options, ""] } : q,
      ),
    }));
  };

  const onOptionChangeHandler = (id, optionIdx, value) => {
    setSurveyData((prevData) => ({
      ...prevData,
      questions: prevData.questions.map((q) => {
        if (q.id !== id) return q;
        const newOptions = q.options.map((opt, i) =>
          i === optionIdx ? value : opt,
        );
        return { ...q, options: newOptions };
      }),
    }));
  };
  const onOptionDeleteButtonClickHandler = (id, optionIdx) => {
    setSurveyData((prevData) => ({
      ...prevData,
      questions: prevData.questions.map((q) => {
        if (q.id !== id) return q;
        return { ...q, options: q.options.filter((_, i) => i !== optionIdx) };
      }),
    }));
  };

  const onQuestionDeleteButtonClickHandler = (id) => {
    setSurveyData((prevData) => ({
      ...prevData,
      questions: prevData.questions.filter((q) => q.id !== id),
    }));
    console.log("질문 삭제:", id);
  };

  const validateSurveyData = () => {
    if (!surveyInfo.name || !surveyInfo.name.trim()) {
      return "설문명을 입력해주세요.";
    }

    if (!surveyInfo.field || !surveyInfo.field.trim()) {
      return "설문 분야를 입력해주세요.";
    }

    if (!surveyInfo.startDate) {
      return "설문 시작일을 입력해주세요.";
    }

    if (!surveyInfo.endDate) {
      return "설문 종료일을 입력해주세요.";
    }

    if (!surveyInfo.expectedDate) {
      return "예상 완료 시간을 입력해주세요.";
    }

    if (!questions || questions.length === 0) {
      return "설문 문항을 1개 이상 추가해주세요.";
    }

    for (let i = 0; i < questions.length; i++) {
      const question = questions[i];
      const questionNumber = i + 1;

      if (!question.text || !question.text.trim()) {
        return `Q${questionNumber} 질문 내용을 입력해주세요.`;
      }

      if (question.type === "척도형") {
        if (!question.scaleLabels || question.scaleLabels.length === 0) {
          return `Q${questionNumber} 척도명을 입력해주세요.`;
        }

        const hasEmptyScaleLabel = question.scaleLabels.some(
          (label) => !label || !label.trim(),
        );

        if (hasEmptyScaleLabel) {
          return `Q${questionNumber} 척도명을 모두 입력해주세요.`;
        }
      }

      if (question.type === "선택형") {
        if (!question.options || question.options.length < 2) {
          return `Q${questionNumber} 선택값은 2개 이상 추가해주세요.`;
        }

        const hasEmptyOption = question.options.some(
          (option) => !option || !option.trim(),
        );

        if (hasEmptyOption) {
          return `Q${questionNumber} 선택값을 모두 입력해주세요.`;
        }
      }
    }

    return "";
  };

  const onSaveButtonClickHandler = async () => {
    const validationMessage = validateSurveyData();

    if (validationMessage) {
      alert(validationMessage);
      return;
    }

    const requestBody = {
      surveyInfo: {
        svTitle: surveyInfo.name,
        envId: surveyInfo.field,
        svStartDate: surveyInfo.startDate,
        svEndDate: surveyInfo.endDate,
        svExpectedCompletionTime: surveyInfo.expectedDate,
      },
      questions: questions.map((question, index) => ({
        qstOrder: index + 1,
        envId: question.type,
        qstContent: question.text || "",
        qstRequired: "Y",

        scaleCount: question.type === "척도형" ? question.scaleCount : null,
        scaleLabels: question.type === "척도형" ? question.scaleLabels : [],

        options:
          question.type === "선택형"
            ? question.options.map((option) => ({
                optContent: option.trim(),
              }))
            : [],

        answerText: question.type === "입력형" ? question.answerText || "" : "",
      })),
    };

    console.log("백엔드로 보낼 데이터:", requestBody);

    try {
      const response = await fetch("http://localhost:8080/api/surveys", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestBody),
      });

      console.log("응답 상태:", response.status);

      const text = await response.text();
      console.log("서버 응답 원문:", text);

      if (!response.ok) {
        alert("설문 저장 요청에 실패했습니다.");
        return;
      }

      if (!text) {
        alert("서버 응답이 비어 있습니다. 백엔드 return 값을 확인하세요.");
        return;
      }

      const json = JSON.parse(text);
      if (json.result) {
        alert("설문이 저장되었습니다.");
      } else {
        alert("설문 저장에 실패했습니다.");
      }
    } catch (error) {
      console.error("설문 저장 오류:", error);
      alert("서버 요청 중 오류가 발생했습니다.");
    }
  };

  const onCancelButtonClickHandler = () => {
    console.log("취소");
  };

  return (
    <div className="create-page">
      <SurveyCreateHeader
        surveyInfo={surveyInfo}
        onSurveyInfoChange={onSurveyInfoChangeHandler}
      />
      <SurveyQuestionList
        questions={questions}
        onQuestionAdd={onQuestionAddButtonClickHandler}
        onQuestionChange={onQuestionChangeHandler}
        onQuestionTypeChange={onQuestionTypeChangeHandler}
        onScaleCountChange={onScaleCountChangeHandler}
        onScaleLabelChange={onScaleLabelChangeHandler}
        onOptionAdd={onOptionAddButtonClickHandler}
        onOptionChange={onOptionChangeHandler}
        onOptionDelete={onOptionDeleteButtonClickHandler}
        onQuestionDelete={onQuestionDeleteButtonClickHandler}
      />
      <SurveyCreateFooter
        onSaveButtonClick={onSaveButtonClickHandler}
        onCancelButtonClick={onCancelButtonClickHandler}
      />
    </div>
  );
};

export default SurveyCreate;
