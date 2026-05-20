import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ContentArea from "./ContentArea";
import "./css/surveyListModule.css";

const SurveyListMain = () => {
  const navigate = useNavigate();

  const [surveys, setSurveys] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  const convertSurveyData = (survey) => {
    const statusMap = {
      Y: {
        status: "응답완료",
        action: "응답완료",
      },
      I: {
        status: "응답 중",
        action: "응답 중",
      },
      C: {
        status: "응답취소",
        action: "응답취소",
      },
      N: {
        status: "미참여",
        action: "응답하기",
      },
    };

    // default 미참여(N)
    const statusInfo = statusMap[survey.trgtYn] ?? statusMap.N;

    return {
      trgtId: survey.trgtId,
      svId: survey.svId,
      title: survey.svTitle,
      period: `${survey.svStartDate} ~ ${survey.svEndDate}`,
      status: statusInfo.status,
      action: statusInfo.action,
    };
  };

  useEffect(() => {
    let ignore = false;

    fetch("http://localhost:8080/api/surveys/target?pageNo=0&listSize=10", {
      method: "GET",
      credentials: "include",
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("설문 목록 조회에 실패했습니다.");
        }

        return response.json();
      })
      .then((json) => {
        if (ignore) {
          return;
        }

        console.log("설문 목록 응답:", json);

        const responseList = json?.result?.result ?? [];
        const surveyList = responseList.map(convertSurveyData);

        setSurveys(surveyList);
        setErrorMessage("");
      })
      .catch((error) => {
        if (ignore) {
          return;
        }

        console.error("설문 목록 조회 오류:", error);
        setErrorMessage("설문 목록을 불러오지 못했습니다.");
      })
      .finally(() => {
        if (ignore) {
          return;
        }

        setIsLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, []);

  const onSurveyActionClick = (survey) => {
    switch (survey.action) {
      case "응답하기":
        navigate(`/surveys/${survey.svId}/response`);
        break;

      case "응답 중":
        alert("임시 저장된 설문응답을 불러옵니다.");
        navigate(`/surveys/${survey.svId}/response?mode=continue`);
        break;

      case "응답완료":
        navigate(`/surveys/${survey.svId}/answer`);
        break;

      case "응답취소":
        alert("응답 취소된 설문은 재응답이 불가능합니다.");
        break;

      default:
        break;
    }
  };

  return (
    <div className="survey-wrapper">
      <h2 className="page-title">진행중 설문 조회</h2>

      {isLoading && <div>설문 목록을 불러오는 중입니다.</div>}

      {errorMessage && <div>{errorMessage}</div>}

      {!isLoading && !errorMessage && (
        <ContentArea
          surveys={surveys}
          onSurveyActionClick={onSurveyActionClick}
        />
      )}
    </div>
  );
};

export default SurveyListMain;
