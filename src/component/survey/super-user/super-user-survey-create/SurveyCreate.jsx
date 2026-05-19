import { useState } from "react";
import "./SurveyCreate.css";
import SurveyCreateHeader from "./SurveyCreateHeader.jsx";
import SurveyFieldList from "./SurveyFieldList.jsx";
import SurveyCreateFooter from "./SurveyCreateFooter.jsx";

const defaultInfo = {
  title: "",
  subtitle: "",
  surveyor: "",
  startDate: "",
  endDate: "",
  overview: "",
};

const makeQuestion = () => ({
  // id 값이 같아서 설문 추가 두번 이상하면 에러나서 무작위로 임의로 설정 + 삭제 하나만되게
  id: Math.random().toString(36).substring(2, 12),
  text: "",
  type: "척도형",
  scaleCount: 1,
  scaleLabels: Array(1).fill(""),
  options: [],
  answerText: "",
});

const makeField = () => ({
  // id 값이 같아서 설문 추가 두번 이상하면 에러나서 무작위로 임의로 설정 + 삭제 하나만되게
  id: Math.random().toString(36).substring(2, 12),
  name: "",
  questions: [],
});

const SurveyCreate = () => {
  const [{ surveyInfo, fields }, setSurveyData] = useState({
    surveyInfo: defaultInfo,
    fields: [],
  });

  const onInfoChangeHandler = (field, value) => {
    setSurveyData((prevData) => ({
      ...prevData,
      surveyInfo: { ...prevData.surveyInfo, [field]: value },
    }));
  };

  const onFieldAddButtonClickHandler = () => {
    setSurveyData((prevData) => ({
      ...prevData,
      fields: [...prevData.fields, makeField()],
    }));
  };

  const onFieldDeleteButtonClickHandler = (fieldId) => {
    setSurveyData((prevData) => ({
      ...prevData,
      fields: prevData.fields.filter((f) => f.id !== fieldId),
    }));
  };

  const onFieldNameChangeHandler = (fieldId, value) => {
    setSurveyData((prevData) => ({
      ...prevData,
      fields: prevData.fields.map((f) =>
        f.id === fieldId ? { ...f, name: value } : f,
      ),
    }));
  };

  const onQuestionAddButtonClickHandler = (fieldId) => {
    setSurveyData((prevData) => ({
      ...prevData,
      fields: prevData.fields.map((f) =>
        f.id === fieldId
          ? { ...f, questions: [...f.questions, makeQuestion()] }
          : f,
      ),
    }));
  };

  const onQuestionDeleteButtonClickHandler = (fieldId, questionId) => {
    setSurveyData((prevData) => ({
      ...prevData,
      fields: prevData.fields.map((f) =>
        f.id === fieldId
          ? { ...f, questions: f.questions.filter((q) => q.id !== questionId) }
          : f,
      ),
    }));
  };

  const onQuestionChangeHandler = (fieldId, questionId, key, value) => {
    setSurveyData((prevData) => ({
      ...prevData,
      fields: prevData.fields.map((f) => {
        if (f.id !== fieldId) return f;
        return {
          ...f,
          questions: f.questions.map((q) =>
            q.id === questionId ? { ...q, [key]: value } : q,
          ),
        };
      }),
    }));
  };

  const onQuestionTypeChangeHandler = (fieldId, questionId, newType) => {
    setSurveyData((prevData) => ({
      ...prevData,
      fields: prevData.fields.map((f) => {
        if (f.id !== fieldId) return f;
        return {
          ...f,
          questions: f.questions.map((q) => {
            if (q.id !== questionId) return q;
            const base = {
              id: q.id,
              text: q.text,
              type: newType,
            };
            if (newType === "척도형")
              return {
                ...base,
                scaleCount: 1,
                scaleLabels: Array(1).fill(""),
                options: [],
                answerText: "",
              };
            if (newType === "입력형")
              return {
                ...base,
                scaleCount: 0,
                scaleLabels: [],
                options: [],
                answerText: "",
              };
            if (newType === "선택형")
              return {
                ...base,
                scaleCount: 0,
                scaleLabels: [],
                options: [],
                answerText: "",
              };
            return base;
          }),
        };
      }),
    }));
  };

  const onScaleCountChangeHandler = (fieldId, questionId, newCount) => {
    const count = Number(newCount);
    setSurveyData((prevData) => ({
      ...prevData,
      fields: prevData.fields.map((f) => {
        if (f.id !== fieldId) return f;
        return {
          ...f,
          questions: f.questions.map((q) => {
            if (q.id !== questionId) return q;
            const prevLabels = q.scaleLabels || [];
            const newLabels = Array(count)
              .fill("")
              .map((_, i) => prevLabels[i] || "");
            return { ...q, scaleCount: count, scaleLabels: newLabels };
          }),
        };
      }),
    }));
  };

  const onScaleLabelChangeHandler = (fieldId, questionId, idx, value) => {
    setSurveyData((prevData) => ({
      ...prevData,
      fields: prevData.fields.map((f) => {
        if (f.id !== fieldId) return f;
        return {
          ...f,
          questions: f.questions.map((q) => {
            if (q.id !== questionId) return q;
            const newLabels = q.scaleLabels.map((l, i) =>
              i === idx ? value : l,
            );
            return { ...q, scaleLabels: newLabels };
          }),
        };
      }),
    }));
  };

  const onOptionAddButtonClickHandler = (fieldId, questionId) => {
    setSurveyData((prevData) => ({
      ...prevData,
      fields: prevData.fields.map((f) => {
        if (f.id !== fieldId) return f;
        return {
          ...f,
          questions: f.questions.map((q) =>
            q.id === questionId ? { ...q, options: [...q.options, ""] } : q,
          ),
        };
      }),
    }));
  };

  const onOptionChangeHandler = (fieldId, questionId, optionIdx, value) => {
    setSurveyData((prevData) => ({
      ...prevData,
      fields: prevData.fields.map((f) => {
        if (f.id !== fieldId) return f;
        return {
          ...f,
          questions: f.questions.map((q) => {
            if (q.id !== questionId) return q;
            const newOptions = q.options.map((o, i) =>
              i === optionIdx ? value : o,
            );
            return { ...q, options: newOptions };
          }),
        };
      }),
    }));
  };

  const onOptionDeleteButtonClickHandler = (fieldId, questionId, optionIdx) => {
    setSurveyData((prevData) => ({
      ...prevData,
      fields: prevData.fields.map((f) => {
        if (f.id !== fieldId) return f;
        return {
          ...f,
          questions: f.questions.map((q) => {
            if (q.id !== questionId) return q;
            return {
              ...q,
              options: q.options.filter((_, i) => i !== optionIdx),
            };
          }),
        };
      }),
    }));
  };

  const onSaveButtonClickHandler = () => {
    console.log("저장");
    console.log("설문 정보:", surveyInfo);
    console.log("분야:", fields);
  };

  return (
    <div className="create-page">
      <h2 className="create-title">새 설문 등록</h2>

      <SurveyCreateHeader
        surveyInfo={surveyInfo}
        onInfoChange={onInfoChangeHandler}
      />

      <SurveyFieldList
        fields={fields}
        onFieldAdd={onFieldAddButtonClickHandler}
        onFieldDelete={onFieldDeleteButtonClickHandler}
        onFieldNameChange={onFieldNameChangeHandler}
        onQuestionAdd={onQuestionAddButtonClickHandler}
        onQuestionDelete={onQuestionDeleteButtonClickHandler}
        onQuestionChange={onQuestionChangeHandler}
        onQuestionTypeChange={onQuestionTypeChangeHandler}
        onScaleCountChange={onScaleCountChangeHandler}
        onScaleLabelChange={onScaleLabelChangeHandler}
        onOptionAdd={onOptionAddButtonClickHandler}
        onOptionChange={onOptionChangeHandler}
        onOptionDelete={onOptionDeleteButtonClickHandler}
      />
      <SurveyCreateFooter onSaveButtonClick={onSaveButtonClickHandler} />
    </div>
  );
};

export default SurveyCreate;
