import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./css/surveyResponseResult.css";
import ResultButtonArea from "./ResultButtonArea";
import ResultProgressArea from "./ResultProgressArea";
import ResultMetaBox from "./ResultMetaBox";
import ResultInfoBox from "./ResultInfoBox";
import ResultPartList from "./ResultPartList";
import { fetchSurveyResponseResult } from "../../../../https/survey/surveyClientFetch";

const SurveySearchMain = () => {
  const navigate = useNavigate();
  const { svId } = useParams();

  const [surveyResult, setSurveyResult] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    let ignore = false;

    const loadSurveyResult = async () => {
      try {
        const response = await fetchSurveyResponseResult(svId);
        console.log("응답 결과 조회 response:", response);
        if (ignore) {
          return;
        }

        setSurveyResult(response.result);
        setErrorMessage("");
      } catch (e) {
        if (ignore) {
          return;
        }

        setErrorMessage(e.message || "응답 결과를 불러오지 못했습니다.");
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    };

    loadSurveyResult();

    return () => {
      ignore = true;
    };
  }, [svId]);

  if (isLoading) {
    return (
      <div className="survey-result-wrapper">
        응답 결과를 불러오는 중입니다.
      </div>
    );
  }

  if (errorMessage) {
    return <div className="survey-result-wrapper">{errorMessage}</div>;
  }

  if (!surveyResult) {
    return <div className="survey-result-wrapper">응답 결과가 없습니다.</div>;
  }

  const progressPercent =
    surveyResult.totalQuestionCount === 0
      ? 0
      : Math.round(
          (surveyResult.answeredQuestionCount /
            surveyResult.totalQuestionCount) *
            100,
        );

  const isSelectedOption = (question, option) => {
    return question.selectedOptions.some(
      (selectedOption) => selectedOption.optId === option.optId,
    );
  };

  const renderScaleAnswer = (question) => {
    return (
      <div className="result-option-row">
        {question.options.map((option) => {
          const selected = isSelectedOption(question, option);

          return (
            <div
              key={option.optId}
              className={`result-option ${selected ? "selected" : ""}`}
            >
              <span className="result-radio" />
              <span>{option.optContent}</span>
            </div>
          );
        })}
      </div>
    );
  };

  const renderChoiceAnswer = (question) => {
    return (
      <div className="result-option-row">
        {question.options.map((option) => {
          const selected = isSelectedOption(question, option);

          return (
            <div
              key={option.optId}
              className={`result-chip ${selected ? "selected" : ""}`}
            >
              <span className="result-check">{selected ? "✓" : ""}</span>
              <span>{option.optContent}</span>
            </div>
          );
        })}
      </div>
    );
  };

  const renderTextAnswer = (question) => {
    return (
      <div className="readonly-answer-box">
        {question.answerText || "작성된 답변이 없습니다."}
      </div>
    );
  };

  const renderAnswer = (question) => {
    switch (question.qstType) {
      case "scale":
        return renderScaleAnswer(question);

      case "choice":
        return renderChoiceAnswer(question);

      case "text":
        return renderTextAnswer(question);

      default:
        return (
          <div className="readonly-answer-box">
            답변 유형을 확인할 수 없습니다.
          </div>
        );
    }
  };

  const onListClick = () => {
    navigate(-1);
  };

  const onPrintClick = () => {
    window.print();
  };

  return (
    <div className="survey-result-wrapper">
      <h2 className="result-page-title">응답 결과 조회</h2>

      <h1 className="result-survey-title">{surveyResult.svTitle}</h1>

      <ResultInfoBox surveyResult={surveyResult} />

      <ResultMetaBox surveyResult={surveyResult} />

      <ResultProgressArea
        surveyResult={surveyResult}
        progressPercent={progressPercent}
      />

      <ResultPartList surveyResult={surveyResult} renderAnswer={renderAnswer} />

      <ResultButtonArea onListClick={onListClick} onPrintClick={onPrintClick} />
    </div>
  );
};

export default SurveySearchMain;
