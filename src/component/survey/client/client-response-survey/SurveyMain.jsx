import { useEffect, useMemo, useState } from "react";
import "./css/surveyMainModal.css";
import SurveyHeader from "./SurveyHeader";
import SurveyProgressArea from "./SurveyProgressArea";
import QuestionCard from "./QuestionCard";
import ButtonArea from "./ButtonArea";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { fetchWrapper } from "../../../login/utils/fetchWrapper";
import {
  getLocalDraft,
  removeLocalDraft,
  saveLocalDraft,
} from "../../../../utils/surveyDraftStorage.js";
/**
 * JWT accessToken의 payload를 읽는 함수
 * 인코딩하는 게 아니라 이미 있는 토큰을 디코딩해서 내용만 확인하는 역할
 */
const parseJwt = (token) => {
  const base64Url = token.split(".")[1];

  if (!base64Url) {
    return null;
  }

  const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");

  const bytes = Uint8Array.from(atob(base64), (char) => char.charCodeAt(0));

  return JSON.parse(new TextDecoder().decode(bytes));
};

/**
 * 현재 로그인 사용자의 usrId 가져오기
 * sessionStorage에는 accessToken만 있으므로 토큰 payload의 usrId 사용
 */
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

const SurveyMain = () => {
  const { svId } = useParams();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const draftSource = searchParams.get("source");
  const freshStart = searchParams.get("fresh");

  const [surveyData, setSurveyData] = useState(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [isDraftLoaded, setIsDraftLoaded] = useState(false);

  const loginUserId = useMemo(() => getLoginUserId(), []);

  useEffect(() => {
    let ignore = false;

    const fetchSurveyForm = async () => {
      try {
        const currentIp = window.location.hostname;

        const json = await fetchWrapper.get(
          `http://${currentIp}:8080/api/surveys/${svId}/form`,
        );

        if (ignore) {
          return;
        }

        setSurveyData(json.survey);
        setErrorMessage("");

        /**
         * 처음부터 작성하기로 들어온 경우
         * localStorage 백업 삭제 후 빈 답변으로 시작
         */
        if (freshStart === "true") {
          removeLocalDraft(loginUserId, svId);
          setAnswers({});
          setCurrentQuestionIndex(0);
          setIsDraftLoaded(true);
          return;
        }

        /**
         * 목록 팝업에서 "이어서 작성" 클릭 후 들어온 경우
         * localStorage 백업 데이터 복원
         * - 작성중 새로고침한 경우
         */
        const localDraft = getLocalDraft(loginUserId, svId);

        if (localDraft) {
          setAnswers(localDraft.answers || {});
          setCurrentQuestionIndex(localDraft.currentQuestionIndex || 0);
          setIsDraftLoaded(true);
          return;
        }

        /**
         * 일반 응답 시작
         */
        setAnswers({});
        setCurrentQuestionIndex(0);
        setIsDraftLoaded(true);
      } catch {
        if (!ignore) {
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
  }, [svId, draftSource, freshStart, loginUserId]);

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
  const currentNumber = totalCount === 0 ? 0 : currentQuestionIndex + 1;
  const progressPercent =
    totalCount === 0 ? 0 : Math.round((currentNumber / totalCount) * 100);

  const QUESTION_TYPE_ENV_ID = {
    척도형: "050100",
    입력형: "050200",
    선택형: "050300",
  };

  const makeRequestAnswers = () => {
    return allQuestions.map((question) => {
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
  };

  /**
   * answers 또는 현재 문항 위치가 바뀔 때마다 localStorage에 자동 백업
   */
  useEffect(() => {
    if (!isDraftLoaded) {
      return;
    }

    if (!loginUserId || !svId) {
      return;
    }

    if (!answers || Object.keys(answers).length === 0) {
      return;
    }

    const timer = setTimeout(() => {
      saveLocalDraft({
        userId: loginUserId,
        surveyId: svId,
        answers,
        currentQuestionIndex,
      });
    }, 500);

    return () => clearTimeout(timer);
  }, [answers, currentQuestionIndex, isDraftLoaded, loginUserId, svId]);

  const onAnswerChangeHandler = (questionId, value) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: value,
    }));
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

  const onTempSaveClickHandler = () => {
    saveLocalDraft({
      userId: loginUserId,
      surveyId: svId,
      answers,
      currentQuestionIndex,
    });

    alert("임시저장되었습니다. 이 브라우저에 저장됩니다.");
    navigate("/surveyList");
  };

  const onSubmitClickHandler = async () => {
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
      svId: svId,
      answers: makeRequestAnswers(),
    };

    try {
      const currentIp = window.location.hostname;

      const response = await fetchWrapper.post(
        `http://${currentIp}:8080/api/surveys/answers/submit`,
        requestBody,
      );

      if (response.result) {
        removeLocalDraft(loginUserId, svId);

        alert("설문이 제출되었습니다.");
        navigate("/surveyList");
      } else {
        alert("설문 제출에 실패했습니다.");
      }
    } catch {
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
        currentNumber={currentNumber}
        answers={answers}
        onAnswerChange={onAnswerChangeHandler}
      />

      <div className="save-notice">
        각 응답은 선택/입력할 때마다 이 브라우저에 자동 백업됩니다.
      </div>

      <ButtonArea
        onPrevClick={onPrevClickHandler}
        currentQuestionIndex={currentQuestionIndex}
        onNextClick={onNextClickHandler}
        totalCount={totalCount}
        onSubmitClick={onSubmitClickHandler}
        onTempSaveClick={onTempSaveClickHandler}
      />
    </div>
  );
};

export default SurveyMain;
