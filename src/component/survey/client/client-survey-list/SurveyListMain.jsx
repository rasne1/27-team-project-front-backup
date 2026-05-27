import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ContentArea from "./ContentArea";
import "./css/surveyListModule.css";
import { fetchWrapper } from "../../../login/utils/fetchWrapper";
import SurveyCancelMain from "../client-response-cancel/SurveyCancelMain.jsx";

const SurveyListMain = () => {
  const navigate = useNavigate();

  const [surveys, setSurveys] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [cancelTargetSurvey, setCancelTargetSurvey] = useState(null);

  const convertSurveyData = (survey) => {
    const statusMap = {
      Y: {
        status: "응답완료",
        action: "조회하기",
        canCancel: true,
      },
      I: {
        status: "응답 중",
        action: "이어하기",
        canCancel: false,
      },
      C: {
        status: "응답취소",
        action: "응답취소",
        canCancel: false,
      },
      N: {
        status: "미참여",
        action: "응답하기",
        canCancel: false,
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
      canCancel: statusInfo.canCancel,
    };
  };

  useEffect(() => {
    let ignore = false;

    const fetchSurveyList = async () => {
      try {
        const currentIp = window.location.hostname;

        const json = await fetchWrapper.get(
          `http://${currentIp}:8080/api/surveys/target?pageNo=0&listSize=10`,
        );

        if (!ignore) {
          console.log("설문 목록 응답:", json);

          const responseList = json?.result?.result ?? [];
          const surveyList = responseList.map(convertSurveyData);

          setSurveys(surveyList);
          setErrorMessage("");
        }
      } catch (error) {
        if (!ignore) {
          console.error("설문 목록 조회 오류:", error);
          setErrorMessage("설문 목록을 불러오지 못했습니다.");
        }
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    };

    fetchSurveyList();

    return () => {
      ignore = true;
    };
  }, []);

  const onSurveyActionClick = async (survey, action = survey.action) => {
    switch (action) {
      case "응답하기":
        navigate(`/surveys/${survey.svId}/response`);
        break;

      case "이어하기":
        alert("임시 저장된 설문응답을 불러옵니다.");
        navigate(`/surveys/${survey.svId}/response?mode=continue`);
        break;

      case "조회하기":
        navigate(`/surveys/${survey.svId}/answer`);
        break;

      case "응답취소":
        if (survey.canCancel) {
          setCancelTargetSurvey(survey);
        } else {
          alert("이미 응답취소 처리된 설문은 상태 변경이 어렵습니다.");
        }
        break;

      default:
        break;
    }
  };

  const onCloseCancelModal = () => {
    setCancelTargetSurvey(null);
  };

  const onConfirmCancelSurvey = async () => {
    if (!cancelTargetSurvey) {
      return;
    }
    try {
      const currentIp = window.location.hostname;

      const response = await fetchWrapper.post(
        `http://${currentIp}:8080/api/surveys/${cancelTargetSurvey.svId}/target/cancel`,
        {},
      );

      if (response.result) {
        alert("응답이 취소되었습니다.");

        setSurveys((prevSurveys) =>
          prevSurveys.map((item) =>
            item.trgtId === cancelTargetSurvey.trgtId
              ? {
                  ...item,
                  status: "응답취소",
                  action: "응답취소",
                  canCancel: false,
                }
              : item,
          ),
        );

        setCancelTargetSurvey(null);
      } else {
        alert("응답 취소에 실패했습니다.");
      }
    } catch (error) {
      console.error("응답 취소 오류:", error);
      alert("응답 취소 중 오류가 발생했습니다.");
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

      {cancelTargetSurvey && (
        <SurveyCancelMain
          currentSurvey={cancelTargetSurvey}
          onClose={onCloseCancelModal}
          onConfirm={onConfirmCancelSurvey}
        />
      )}
    </div>
  );
};

export default SurveyListMain;
