import { useEffect, useState } from "react";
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
  const { surveyCategory, svId } = useParams();

  const isEditMode = !!svId;

  const navigate = useNavigate();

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

  useEffect(() => {
    if (!isEditMode) {
      return;
    }

    const loadSurvey = async () => {
      const currentIp = window.location.hostname;

      try {
        const surveyInfo = await fetchWrapper.get(
          `http://${currentIp}:8080/api/surveys/${svId}`,
        );

        const surveyDetail = await fetchWrapper.get(
          `http://${currentIp}:8080/api/surveys/${svId}/edit-detail`,
        );

        const detailRows = surveyDetail.result ?? [];

        const sectionMap = new Map();

        detailRows.forEach((row) => {
          const sectionKey = `${row.ptOrder}-${row.ptTitle}`;

          if (!sectionMap.has(sectionKey)) {
            sectionMap.set(sectionKey, {
              id: createClientId(),
              sectionName: row.ptTitle,
              questions: [],
            });
          }

          const section = sectionMap.get(sectionKey);

          let question = section.questions.find(
            (item) => item.qstId === row.qstId,
          );

          if (!question) {
            question = {
              id: createClientId(),
              qstId: row.qstId,
              type:
                row.envId === "050100"
                  ? "척도형"
                  : row.envId === "050200"
                    ? "입력형"
                    : "선택형",
              content: row.qstContent,
              scaleCount: "",
              scaleLabels: [],
              options: [],
            };

            section.questions.push(question);
          }

          if (row.optContent) {
            if (row.envId === "050100") {
              question.scaleLabels.push(row.optContent);
            } else if (row.envId === "050300") {
              question.options.push(row.optContent);
            }
          }
        });

        const sections = Array.from(sectionMap.values());

        sections.forEach((section) => {
          section.questions.forEach((question) => {
            if (question.type === "척도형" && question.scaleLabels.length > 0) {
              question.scaleCount = String(question.scaleLabels.length);
            }
          });
        });

        setSurveyData({
          title: surveyInfo.result.svTitle ?? "",
          subtitle: surveyInfo.result.svSubTitle ?? "",
          overview: surveyInfo.result.svOverview ?? "",
          startDate: surveyInfo.result.svStartDate ?? "",
          endDate: surveyInfo.result.svEndDate ?? "",
          expectedCompletionTime:
            surveyInfo.result.svExpectedCompletionTime ?? "",
          envId: surveyInfo.result.envId ?? "",
          sections,
        });
      } catch (error) {
        console.error(error);
        alert("설문 정보를 불러오지 못했습니다.");
      }
    };

    loadSurvey();
  }, [svId, isEditMode]);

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
        // 로그인 기능 완성되면 수정해야함!!!!
        usrCreateId: "youjin",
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
      let result;

      if (isEditMode) {
        result = await fetchWrapper.put(
          `http://${currentIp}:8080/api/surveys/${svId}`,
          requestBody,
        );
      } else {
        result = await fetchWrapper.post(
          `http://${currentIp}:8080/api/surveys/create`,
          requestBody,
        );
      }

      if (result.result) {
        alert(isEditMode ? "설문이 수정되었습니다." : "설문이 저장되었습니다.");

        navigate(-1);
      } else {
        alert(
          isEditMode
            ? "설문 수정에 실패했습니다."
            : "설문 저장에 실패했습니다.",
        );
      }
    } catch {
      alert(
        isEditMode
          ? "설문 수정 중 오류가 발생했습니다."
          : "설문 저장 중 오류가 발생했습니다.",
      );
    }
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
