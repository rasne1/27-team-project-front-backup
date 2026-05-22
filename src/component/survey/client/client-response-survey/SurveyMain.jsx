import { useEffect, useMemo, useState } from "react";
import "./css/surveyMainModal.css";
import SurveyHeader from "./SurveyHeader";
import SurveyProgressArea from "./SurveyProgressArea";
import QuestionCard from "./QuestionCard";
import ButtonArea from "./ButtonArea";
import { useNavigate, useParams } from "react-router-dom";
import { fetchWrapper } from "../../../login/utils/fetchWrapper";

const SurveyMain = () => {
  const { svId } = useParams();
  const navigate = useNavigate();
  const [surveyData, setSurveyData] = useState(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    let ignore = false;

    const fetchSurveyForm = async () => {
      try {
        const currentIp = window.location.hostname;

        const json = await fetchWrapper.get(
          `http://${currentIp}:8080/api/surveys/${svId}/form`,
        );

        if (!ignore) {
          console.log("설문 양식 조회 결과:", json);

          setSurveyData(json.survey);
          setCurrentQuestionIndex(0);
          setErrorMessage("");
        }
      } catch (error) {
        if (!ignore) {
          console.error("설문 양식 조회 오류:", error);
          setErrorMessage("설문 정보를 불러오지 못했습니다.");
        }
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    };

    fetchSurveyForm();

    return () => {
      ignore = true;
    };
  }, [svId]);

  const allQuestions = useMemo(() => {
    if (!surveyData?.sections) {
      return [];
    }

    return surveyData.sections.flatMap((section) =>
      (section.questions || []).map((question) => ({
        ...question,
        sectionTitle: section.title,
      })),
    );
  }, [surveyData]);

  const currentQuestion = allQuestions[currentQuestionIndex];

  const totalCount = allQuestions.length;
  const currentNumber = currentQuestionIndex + 1;
  const progressPercent = Math.round((currentNumber / totalCount) * 100);

  const QUESTION_TYPE_ENV_ID = {
    척도형: "050100",
    입력형: "050200",
    선택형: "050300",
  };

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

  const onSubmitClickHandler = async () => {
    const submitAnswers = allQuestions.map((question) => {
      const answerValue = answers[question.questionId];
      const questionType = question.type?.trim();
      const envId = QUESTION_TYPE_ENV_ID[questionType];

      if (questionType === "척도형") {
        return {
          questionId: question.questionId,
          envId: envId,
          answerText: null,
          selectedOptions: answerValue ? [answerValue] : [],
        };
      }

      if (questionType === "입력형") {
        return {
          questionId: question.questionId,
          envId: envId,
          answerText: answerValue || "",
          selectedOptions: [],
        };
      }

      if (questionType === "선택형") {
        return {
          questionId: question.questionId,
          envId: envId,
          answerText: null,
          selectedOptions: Array.isArray(answerValue) ? answerValue : [],
        };
      }

      return {
        questionId: question.questionId,
        envId: envId || null,
        answerText: null,
        selectedOptions: [],
      };
    });

    const requiredNotAnswered = allQuestions.some((question) => {
      if (question.requiredYn !== "Y") {
        return false;
      }

      const answerValue = answers[question.questionId];

      if (question.type === "입력형") {
        return !answerValue || answerValue.trim() === "";
      }

      if (question.type === "척도형") {
        return !answerValue;
      }

      if (question.type === "선택형") {
        return !Array.isArray(answerValue) || answerValue.length === 0;
      }

      return false;
    });

    if (requiredNotAnswered) {
      alert("필수 문항에 모두 응답해주세요.");
      return;
    }

    const requestBody = {
      answers: submitAnswers,
    };

    try {
      const currentIp = window.location.hostname;

      // console.log("제출 requestBody:", requestBody);
      const response = await fetchWrapper.post(
        `http://${currentIp}:8080/api/surveys/${svId}/answers/submit`,
        requestBody,
      );

      // console.log("설문 제출 결과:", response);

      if (response.result) {
        alert("설문이 제출되었습니다.");
        navigate("/surveyList");
      } else {
        alert("설문 제출에 실패했습니다.");
      }
    } catch (error) {
      console.error("설문 제출 오류:", error);
      alert("설문 제출 중 오류가 발생했습니다.");
    }
  };

  if (isLoading) {
    return (
      <div className="survey-response-wrapper">
        <h2 className="page-title">설문 응답</h2>
        <div>설문 정보를 불러오는 중입니다.</div>
      </div>
    );
  }

  if (errorMessage) {
    return (
      <div className="survey-response-wrapper">
        <h2 className="page-title">설문 응답</h2>
        <div>{errorMessage}</div>
      </div>
    );
  }

  if (!surveyData) {
    return (
      <div className="survey-response-wrapper">
        <h2 className="page-title">설문 응답</h2>
        <div>설문 정보가 없습니다.</div>
      </div>
    );
  }

  if (totalCount === 0) {
    return (
      <div className="survey-response-wrapper">
        <h2 className="page-title">설문 응답</h2>
        <SurveyHeader surveyData={surveyData} currentQuestion={null} />
        <div>등록된 문항이 없습니다.</div>
      </div>
    );
  }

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
