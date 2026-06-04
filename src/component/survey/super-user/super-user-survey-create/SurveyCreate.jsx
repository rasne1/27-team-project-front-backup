import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import "./css/surveyCreate.css";
import SurveyBasicCard from "./SurveyBasicCard";
import SurveyQuestionHeader from "./SurveyQuestionHeader";
import SurveyList from "./SurveyList";
import BottomButtonArea from "./BottomButtonArea";
import { fetchWrapper } from "../../../login/utils/fetchWrapper";
import {
  surveyActions,
  surveyThunks,
} from "../../../../toolkit/slices/surveySlice";

let tempIdSeq = 0;

const createClientId = () => {
  if (window.crypto && typeof window.crypto.randomUUID === "function") {
    return window.crypto.randomUUID();
  }
  tempIdSeq += 1;
  return `tmp-${Date.now()}-${tempIdSeq}-${Math.random().toString(36).slice(2, 10)}`;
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
  if (!Number.isInteger(count) || count < 1 || count > 10) return [];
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

const buildSectionsFromQuestions = (flatQuestions) => {
  if (!Array.isArray(flatQuestions) || flatQuestions.length === 0) return [];

  const sectionsMap = {};

  flatQuestions.forEach((row) => {
    const sectionName = row.ptTitle || "기본 분야";
    if (!sectionsMap[sectionName]) {
      sectionsMap[sectionName] = {};
    }

    const qKey = row.qstId || row.qstContent || "empty-question";

    if (!sectionsMap[sectionName][qKey]) {
      const typeCode = row.envId || row.qstType;
      let detectedType = "척도형";

      if (typeCode === "050100") {
        detectedType = "척도형";
      } else if (typeCode === "050200") {
        detectedType = "입력형";
      } else if (typeCode === "050300") {
        detectedType = "선택형";
      } else {
        if (typeCode === "입력형") detectedType = "입력형";
        if (typeCode === "선택형") detectedType = "선택형";
      }

      sectionsMap[sectionName][qKey] = {
        type: detectedType,
        content: row.qstContent || "",
        scaleCount: row.scaleCount || "",
        rawOptions: [],
      };
    }

    const currentQuestion = sectionsMap[sectionName][qKey];
    const optionText = row.optContent || row.optionContent || "";
    if (optionText) {
      currentQuestion.rawOptions.push(optionText);
    }

    if (Array.isArray(row.scaleLabel)) {
      row.scaleLabel.forEach((l) =>
        currentQuestion.rawOptions.push(
          typeof l === "object" ? l.optContent : l,
        ),
      );
    }
    if (Array.isArray(row.options)) {
      row.options.forEach((o) =>
        currentQuestion.rawOptions.push(
          typeof o === "object" ? o.optContent : o,
        ),
      );
    }
  });

  return Object.keys(sectionsMap).map((sectionName) => {
    const questionsObj = sectionsMap[sectionName];

    return {
      id: createClientId(),
      sectionName: sectionName,
      questions: Object.keys(questionsObj).map((qKey) => {
        const qData = questionsObj[qKey];
        const uniqueOptions = [...new Set(qData.rawOptions)].filter(Boolean);

        let finalScaleCount = "";
        let finalScaleLabels = [];
        let finalOptions = [];

        if (qData.type === "척도형") {
          finalScaleCount =
            qData.scaleCount ||
            (uniqueOptions.length > 0 ? String(uniqueOptions.length) : "");
          finalScaleLabels = uniqueOptions;
        } else if (qData.type === "선택형") {
          finalOptions = uniqueOptions;
        }

        return {
          id: createClientId(),
          type: qData.type,
          content: qData.content,
          scaleCount: finalScaleCount,
          scaleLabels: finalScaleLabels,
          options: finalOptions,
        };
      }),
    };
  });
};

const SurveyCreate = () => {
  const { surveyCategory, svId } = useParams();

  const isEditMode = !!svId;

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const getSurveyEnvId = (category) => {
    switch (category) {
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
    surveyInfo: {
      title: "",
      subtitle: "",
      overview: "",
      startDate: "",
      endDate: "",
      envId: "",
      expectedCompletionTime: "",
    },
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
    setSurveyData((prev) => ({ ...prev, [field]: value }));
  };

  const onAddSection = () => {
    setSurveyData((prev) => ({
      ...prev,
      sections: [...prev.sections, createSection()],
    }));
  };

  const onSectionNameChange = (sectionId, value) => {
    setSurveyData((prev) => ({
      ...prev,
      sections: prev.sections.map((sec) =>
        sec.id === sectionId ? { ...sec, sectionName: value } : sec,
      ),
    }));
  };

  const onAddQuestion = (sectionId) => {
    setSurveyData((prev) => {
      const targetId = sectionId || prev.sections[prev.sections.length - 1].id;

      return {
        ...prev,
        sections: prev.sections.map((sec) =>
          sec.id === targetId
            ? {
                ...sec,
                questions: [...sec.questions, createQuestion("척도형")],
              }
            : sec,
        ),
      };
    });
  };

  const onQuestionChange = (sectionId, questionId, field, value) => {
    setSurveyData((prev) => ({
      ...prev,
      sections: prev.sections.map((sec) =>
        sec.id === sectionId
          ? {
              ...sec,
              questions: sec.questions.map((q) => {
                if (q.id !== questionId) return q;

                if (field === "scaleCount") {
                  return {
                    ...q,
                    scaleCount: value,
                    scaleLabels: createScaleLabels(value, q.scaleLabels),
                  };
                }

                return { ...q, [field]: value };
              }),
            }
          : sec,
      ),
    }));
  };

  const onQuestionTypeChange = (sectionId, questionId, newType) => {
    setSurveyData((prev) => ({
      ...prev,
      sections: prev.sections.map((sec) =>
        sec.id === sectionId
          ? {
              ...sec,
              questions: sec.questions.map((q) => {
                if (q.id !== questionId) return q;

                return {
                  ...q,
                  type: newType,
                  scaleCount: "",
                  scaleLabels: [],
                  options: [],
                };
              }),
            }
          : sec,
      ),
    }));
  };

  const onAddOption = (sectionId, questionId) => {
    setSurveyData((prev) => ({
      ...prev,
      sections: prev.sections.map((sec) =>
        sec.id === sectionId
          ? {
              ...sec,
              questions: sec.questions.map((q) =>
                q.id === questionId
                  ? { ...q, options: [...(q.options || []), ""] }
                  : q,
              ),
            }
          : sec,
      ),
    }));
  };

  const onDeleteOption = (sectionId, questionId, optionIndex) => {
    setSurveyData((prev) => ({
      ...prev,
      sections: prev.sections.map((sec) => {
        if (sec.id !== sectionId) return sec;

        return {
          ...sec,
          questions: sec.questions.map((q) => {
            if (q.id !== questionId) return q;

            return {
              ...q,
              options: q.options.filter((_, index) => index !== optionIndex),
            };
          }),
        };
      }),
    }));
  };

  const onScaleLabelChange = (sectionId, questionId, labelIndex, value) => {
    setSurveyData((prev) => ({
      ...prev,
      sections: prev.sections.map((sec) =>
        sec.id === sectionId
          ? {
              ...sec,
              questions: sec.questions.map((q) =>
                q.id === questionId
                  ? {
                      ...q,
                      scaleLabels: q.scaleLabels.map((l, i) =>
                        i === labelIndex ? value : l,
                      ),
                    }
                  : q,
              ),
            }
          : sec,
      ),
    }));
  };

  const onOptionChange = (sectionId, questionId, optionIndex, value) => {
    setSurveyData((prev) => ({
      ...prev,
      sections: prev.sections.map((sec) =>
        sec.id === sectionId
          ? {
              ...sec,
              questions: sec.questions.map((q) =>
                q.id === questionId
                  ? {
                      ...q,
                      options: q.options.map((o, i) =>
                        i === optionIndex ? value : o,
                      ),
                    }
                  : q,
              ),
            }
          : sec,
      ),
    }));
  };

  const onDeleteQuestion = (sectionId, questionId) => {
    setSurveyData((prev) => ({
      ...prev,
      sections: prev.sections.map((sec) =>
        sec.id === sectionId
          ? {
              ...sec,
              questions: sec.questions.filter((q) => q.id !== questionId),
            }
          : sec,
      ),
    }));
  };

  const hasSectionData = (section) => {
    if (String(section.sectionName ?? "").trim() !== "") return true;

    return section.questions.some((q) => {
      const hasContent = String(q.content ?? "").trim() !== "";
      const hasScaleCount = String(q.scaleCount ?? "").trim() !== "";
      const hasScaleLabels = (q.scaleLabels || []).some(
        (l) => String(l ?? "").trim() !== "",
      );
      const hasOptions = (q.options || []).some(
        (o) => String(o ?? "").trim() !== "",
      );

      return hasContent || hasScaleCount || hasScaleLabels || hasOptions;
    });
  };

  const onDeleteSection = (sectionId) => {
    setSurveyData((prev) => {
      const targetSection = prev.sections.find((sec) => sec.id === sectionId);

      if (!targetSection) return prev;

      if (
        hasSectionData(targetSection) &&
        !window.confirm(
          "작성 중인 데이터가 있습니다. 분야를 삭제하면 안에 작성된 데이터가 모두 사라집니다. 삭제하시겠습니까?",
        )
      ) {
        return prev;
      }
      return {
        ...prev,
        sections: prev.sections.filter((sec) => sec.id !== sectionId),
      };
    });
  };

  const isBlank = (value) => String(value ?? "").trim() === "";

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
    if (
      isBlank(surveyData.expectedCompletionTime) ||
      Number(surveyData.expectedCompletionTime) <= 0
    ) {
      alert("예상 완료 시간은 1분 이상 입력해주세요.");
      return false;
    }
    if (surveyData.sections.length === 0) {
      alert("분야를 하나 이상 추가해주세요.");
      return false;
    }

    for (let i = 0; i < surveyData.sections.length; i++) {
      const sec = surveyData.sections[i];

      if (isBlank(sec.sectionName)) {
        alert(`${i + 1}번째 분야명을 입력해주세요.`);
        return false;
      }

      if (sec.questions.length === 0) {
        alert(`${i + 1}번째 분야에 질문을 하나 이상 추가해주세요.`);
        return false;
      }

      for (let j = 0; j < sec.questions.length; j++) {
        const q = sec.questions[j];

        if (isBlank(q.type)) {
          alert(`${i + 1}번째 분야의 ${j + 1}번 질문 유형을 선택해주세요.`);
          return false;
        }

        if (isBlank(q.content)) {
          alert(`${i + 1}번째 분야의 ${j + 1}번 질문 내용을 입력해주세요.`);
          return false;
        }

        if (q.type === "척도형" && isBlank(q.scaleCount)) {
          alert(`${i + 1}번째 분야의 ${j + 1}번 척도 개수를 선택해주세요.`);
          return false;
        }

        if (q.type === "선택형") {
          const validOpts = (q.options || []).filter((o) => !isBlank(o));

          if (validOpts.length === 0) {
            alert(
              `${i + 1}번째 분야의 ${j + 1}번 선택지를 하나 이상 입력해주세요.`,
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
    if (!validateSurveyData()) return;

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
        usrCreateId: "youjin",
      },

      parts: surveyData.sections.map((sec, secIndex) => ({
        ptTitle: sec.sectionName,
        ptOrder: secIndex + 1,
        questions: sec.questions.map((q, qIndex) => ({
          qstOrder: qIndex + 1,
          qstRequired: "Y",
          qstContent: q.content,
          qstType: q.type,
          envId: getQuestionTypeEnvId(q.type),
          scaleCount: q.type === "척도형" ? q.scaleCount : null,
          scaleLabel:
            q.type === "척도형"
              ? (q.scaleLabels || [])
                  .filter((l) => !isBlank(l))
                  .map((l, i) => ({ optOrder: i + 1, optContent: l }))
              : null,
          options:
            q.type === "선택형"
              ? (q.options || [])
                  .filter((o) => !isBlank(o))
                  .map((o, i) => ({ optOrder: i + 1, optContent: o }))
              : q.type === "척도형"
                ? (q.scaleLabels || [])
                    .filter((l) => !isBlank(l))
                    .map((l, i) => ({ optOrder: i + 1, optContent: l }))
                : [],
        })),
      })),
    };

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
