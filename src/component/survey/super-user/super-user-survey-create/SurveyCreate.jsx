import { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./css/surveyCreate.css";
import SurveyBasicCard from "./SurveyBasicCard";
import SurveyQuestionHeader from "./SurveyQuestionHeader";
import SurveyList from "./SurveyList";
import BottomButtonArea from "./BottomButtonArea";
import { fetchWrapper } from "../../../login/utils/fetchWrapper";

let tempIdSeq = 0;

const createClientId = () => {
  if (window.crypto && typeof window.crypto.randomUUID === "function") {
    return window.crypto.randomUUID();
  }

  tempIdSeq += 1;

  return `tmp-${Date.now()}-${tempIdSeq}-${Math.random()
    .toString(36)
    .slice(2, 10)}`;
};

const QUESTION_TYPE_ENV_ID = {
  척도형: "050100",
  입력형: "050200",
  선택형: "050300",
};

const parseJwt = (token) => {
  const base64Url = token.split(".")[1];

  if (!base64Url) {
    return null;
  }

  const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");

  const bytes = Uint8Array.from(atob(base64), (char) => char.charCodeAt(0));

  return JSON.parse(new TextDecoder().decode(bytes));
};

const getLoginUserId = () => {
  const token = sessionStorage.getItem("accessToken");

  if (!token) {
    return null;
  }

  try {
    const payload = parseJwt(token);
    return payload?.usrId || null;
  } catch {
    return null;
  }
};

const getQuestionTypeEnvId = (questionType) => {
  return QUESTION_TYPE_ENV_ID[questionType] || "";
};

const scaleCountOptions = Array.from({ length: 10 }, (_, index) => index + 1);

const createScaleLabels = (scaleCount, prevLabels = []) => {
  const count = Number(scaleCount);

  if (!Number.isInteger(count) || count < 1 || count > 10) {
    return [];
  }

  return Array.from({ length: count }, (_, index) => prevLabels[index] || "");
};

const createQuestion = (questionType = "") => ({
  id: createClientId(),
  type: questionType,
  content: "",
  scaleCount: "",
  scaleLabels: [],
  options: [],
});

const createDefaultQuestions = () => [
  createQuestion("척도형"),
  createQuestion("입력형"),
  createQuestion("선택형"),
];

const createDefaultSection = () => ({
  id: createClientId(),
  sectionName: "",
  questions: createDefaultQuestions(),
});

const createSection = () => ({
  id: createClientId(),
  sectionName: "",
  questions: createDefaultQuestions(),
});

const SurveyCreate = () => {
  const { surveyCategory } = useParams();

  const navigate = useNavigate();

  const loginUserId = useMemo(() => getLoginUserId(), []);
  const getSurveyEnvId = (surveyCategory) => {
    switch (surveyCategory) {
      case "satisfaction":
        return "070300";

      case "demand":
        return "070100";

      case "prepost":
        return "070200";

      default:
        return "";
    }
  };

  const surveyEnvId = getSurveyEnvId(surveyCategory);

  const [surveyData, setSurveyData] = useState({
    title: "",
    subtitle: "",
    overview: "",
    startDate: "",
    endDate: "",
    envId: "",
    expectedCompletionTime: "",
    sections: [createDefaultSection()],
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
      sections: [...prev.sections, createSection()],
    }));
  };

  const onDeleteOption = (sectionId, questionId, optionIndex) => {
    setSurveyData((prevData) => ({
      ...prevData,
      sections: prevData.sections.map((section) => {
        if (section.id !== sectionId) {
          return section;
        }

        return {
          ...section,
          questions: section.questions.map((question) => {
            if (question.id !== questionId) {
              return question;
            }

            return {
              ...question,
              options: question.options.filter(
                (_, index) => index !== optionIndex,
              ),
            };
          }),
        };
      }),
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
    setSurveyData((prev) => {
      if (!sectionId) {
        const lastSectionId = prev.sections[prev.sections.length - 1].id;

        return {
          ...prev,
          sections: prev.sections.map((section) =>
            section.id === lastSectionId
              ? {
                  ...section,
                  questions: [...section.questions, createQuestion("척도형")],
                }
              : section,
          ),
        };
      }

      return {
        ...prev,
        sections: prev.sections.map((section) =>
          section.id === sectionId
            ? {
                ...section,
                questions: [...section.questions, createQuestion("척도형")],
              }
            : section,
        ),
      };
    });
  };

  const onQuestionChange = (sectionId, questionId, field, value) => {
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

                if (field === "scaleCount") {
                  return {
                    ...question,
                    scaleCount: value,
                    scaleLabels: createScaleLabels(value, question.scaleLabels),
                  };
                }

                return {
                  ...question,
                  [field]: value,
                };
              }),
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
                    scaleCount: "",
                    scaleLabels: [],
                    options: [],
                  };
                }

                if (newType === "입력형") {
                  return {
                    ...question,
                    type: "입력형",
                    scaleCount: "",
                    scaleLabels: [],
                    options: [],
                  };
                }

                if (newType === "선택형") {
                  return {
                    ...question,
                    type: "선택형",
                    scaleCount: "",
                    scaleLabels: [],
                    options: [],
                  };
                }

                return {
                  ...question,
                  type: newType,
                  scaleCount: "",
                  scaleLabels: [],
                  options: [],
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
                      options: [...(question.options || []), ""],
                    }
                  : question,
              ),
            }
          : section,
      ),
    }));
  };

  const onScaleLabelChange = (sectionId, questionId, labelIndex, value) => {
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
                      scaleLabels: question.scaleLabels.map((label, index) =>
                        index === labelIndex ? value : label,
                      ),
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

  const hasSectionData = (section) => {
    if (String(section.sectionName ?? "").trim() !== "") {
      return true;
    }

    return section.questions.some((question) => {
      const hasContent = String(question.content ?? "").trim() !== "";
      const hasScaleCount = String(question.scaleCount ?? "").trim() !== "";
      const hasScaleLabels = (question.scaleLabels || []).some(
        (label) => String(label ?? "").trim() !== "",
      );
      const hasOptions = (question.options || []).some(
        (option) => String(option ?? "").trim() !== "",
      );

      return hasContent || hasScaleCount || hasScaleLabels || hasOptions;
    });
  };

  const onDeleteSection = (sectionId) => {
    setSurveyData((prev) => {
      const targetSection = prev.sections.find(
        (section) => section.id === sectionId,
      );

      if (!targetSection) {
        return prev;
      }

      if (hasSectionData(targetSection)) {
        const isConfirmed = window.confirm(
          "작성 중인 데이터가 있습니다. 분야를 삭제하면 안에 작성된 데이터가 모두 사라집니다. 삭제하시겠습니까?",
        );

        if (!isConfirmed) {
          return prev;
        }
      }

      return {
        ...prev,
        sections: prev.sections.filter((section) => section.id !== sectionId),
      };
    });
  };

  const isBlank = (value) => {
    return String(value ?? "").trim() === "";
  };

  const validateSurveyData = () => {
    if (isBlank(surveyData.title)) {
      alert("설문 제목을 입력해주세요.");
      return false;
    }

    if (isBlank(surveyData.subtitle)) {
      alert("설문 부제목을 입력해주세요.");
      return false;
    }

    if (isBlank(surveyData.overview)) {
      alert("설문 개요를 입력해주세요.");
      return false;
    }

    if (isBlank(surveyData.startDate)) {
      alert("설문 시작일을 입력해주세요.");
      return false;
    }

    if (isBlank(surveyData.endDate)) {
      alert("설문 종료일을 입력해주세요.");
      return false;
    }

    if (surveyData.startDate > surveyData.endDate) {
      alert("설문 종료일은 시작일보다 빠를 수 없습니다.");
      return false;
    }

    if (isBlank(surveyData.expectedCompletionTime)) {
      alert("예상 완료 시간을 입력해주세요.");
      return false;
    }

    if (Number(surveyData.expectedCompletionTime) <= 0) {
      alert("예상 완료 시간은 1분 이상 입력해주세요.");
      return false;
    }

    if (surveyData.sections.length === 0) {
      alert("분야를 하나 이상 추가해주세요.");
      return false;
    }

    for (
      let sectionIndex = 0;
      sectionIndex < surveyData.sections.length;
      sectionIndex++
    ) {
      const section = surveyData.sections[sectionIndex];

      if (isBlank(section.sectionName)) {
        alert(`${sectionIndex + 1}번째 분야명을 입력해주세요.`);
        return false;
      }

      if (section.questions.length === 0) {
        alert(`${sectionIndex + 1}번째 분야에 질문을 하나 이상 추가해주세요.`);
        return false;
      }

      for (
        let questionIndex = 0;
        questionIndex < section.questions.length;
        questionIndex++
      ) {
        const question = section.questions[questionIndex];

        if (isBlank(question.type)) {
          alert(
            `${sectionIndex + 1}번째 분야의 ${questionIndex + 1}번 질문 유형을 선택해주세요.`,
          );
          return false;
        }

        if (isBlank(question.content)) {
          alert(
            `${sectionIndex + 1}번째 분야의 ${questionIndex + 1}번 질문 내용을 입력해주세요.`,
          );
          return false;
        }

        if (question.type === "척도형") {
          if (isBlank(question.scaleCount)) {
            alert(
              `${sectionIndex + 1}번째 분야의 ${questionIndex + 1}번 척도 개수를 선택해주세요.`,
            );
            return false;
          }
        }

        if (question.type === "선택형") {
          const validOptions = (question.options || []).filter(
            (option) => !isBlank(option),
          );

          if (validOptions.length === 0) {
            alert(
              `${sectionIndex + 1}번째 분야의 ${questionIndex + 1}번 선택지를 하나 이상 입력해주세요.`,
            );
            return false;
          }
        }
      }
    }

    return true;
  };

  const onSaveSurveyHandler = async () => {
    const currentIp = window.location.hostname;
    if (!loginUserId) {
      alert("로그인 정보를 확인할 수 없습니다. 다시 로그인해주세요.");
      return;
    }

    if (!validateSurveyData()) {
      return;
    }
    const requestBody = {
      surveyInfo: {
        svTitle: surveyData.title,
        svSubTitle: surveyData.subtitle,
        svOverview: surveyData.overview,
        svStatus: "1",
        svStartDate: surveyData.startDate,
        svEndDate: surveyData.endDate,
        svExpectedCompletionTime: Number(surveyData.expectedCompletionTime),
        envId: surveyEnvId,
        usrCreateId: loginUserId,
      },

      parts: surveyData.sections.map((section, sectionIndex) => ({
        ptTitle: section.sectionName,
        ptOrder: sectionIndex + 1,

        questions: section.questions.map((question, questionIndex) => ({
          qstOrder: questionIndex + 1,
          qstRequired: "Y",
          qstContent: question.content,
          qstType: question.type,

          envId: getQuestionTypeEnvId(question.type),

          scaleCount: question.type === "척도형" ? question.scaleCount : null,
          scaleLabel: question.type === "척도형" ? question.scaleLabels : null,

          options:
            question.type === "선택형"
              ? (question.options || [])
                  .filter((option) => option.trim() !== "")
                  .map((option, optionIndex) => ({
                    optOrder: optionIndex + 1,
                    optContent: option,
                  }))
              : question.type === "척도형"
                ? (question.scaleLabels || [])
                    .filter((label) => label.trim() !== "")
                    .map((label, labelIndex) => ({
                      optOrder: labelIndex + 1,
                      optContent: label,
                    }))
                : [],
        })),
      })),
    };

    // console.log("백엔드로 보낼 데이터:", requestBody);
    // console.log(JSON.stringify(requestBody, null, 2));
    try {
      const result = await fetchWrapper.post(
        `http://${currentIp}:8080/api/surveys/create`,
        requestBody,
      );

      // console.log("설문 저장 결과:", result);

      if (result.result) {
        alert("설문이 저장되었습니다.");

        navigate(`/survey-list/${surveyCategory}`);
      } else {
        alert("설문 저장에 실패했습니다.");
      }
    } catch {
      // console.error("설문 저장 오류:", error);
      alert("설문 저장 중 오류가 발생했습니다.");
    }
  };

  let questionNumber = 0;

  return (
    <div className="survey-create-wrapper">
      <SurveyBasicCard
        surveyData={surveyData}
        onBasicInfoChange={onBasicInfoChange}
        loginUserId={loginUserId}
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
        onDeleteOption={onDeleteOption}
        questionNumber={questionNumber}
        onQuestionTypeChange={onQuestionTypeChange}
        onQuestionChange={onQuestionChange}
        onDeleteQuestion={onDeleteQuestion}
        onOptionChange={onOptionChange}
        onScaleLabelChange={onScaleLabelChange}
        scaleCountOptions={scaleCountOptions}
        onDeleteSection={onDeleteSection}
      />

      <BottomButtonArea
        onSaveSurvey={onSaveSurveyHandler}
        onAddSection={onAddSection}
      />
    </div>
  );
};

export default SurveyCreate;
