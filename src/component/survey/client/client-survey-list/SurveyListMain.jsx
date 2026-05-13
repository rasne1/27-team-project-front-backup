import { BrowserRouter, useNavigate } from "react-router-dom";
import ContentArea from "./ContentArea";
import "./css/surveyListModule.css";

const surveys = [
  {
    id: 1,
    title: "2026 서비스 만족도 조사",
    period: "2024-06-01 ~ 2024-06-30",
    status: "미참여",
    action: "응답하기",
  },
  {
    id: 2,
    title: "2026 서비스 만족도 조사",
    period: "2024-06-01 ~ 2024-06-30",
    status: "응답 중",
    action: "응답 중",
  },
  {
    id: 3,
    title: "2026 서비스 만족도 조사",
    period: "2024-06-01 ~ 2024-06-30",
    status: "응답완료",
    action: "응답완료",
  },
  {
    id: 4,
    title: "2026 서비스 만족도 조사",
    period: "2024-06-01 ~ 2024-06-30",
    status: "응답취소",
    action: "응답취소",
  },
  {
    id: 5,
    title: "2026 서비스 만족도 조사",
    period: "2024-06-01 ~ 2024-06-30",
    status: "미참여",
    action: "응답하기",
  },
  {
    id: 6,
    title: "2026 서비스 만족도 조사",
    period: "2024-06-01 ~ 2024-06-30",
    status: "미참여",
    action: "응답하기",
  },
  {
    id: 7,
    title: "2026 서비스 만족도 조사",
    period: "2024-06-01 ~ 2024-06-30",
    status: "미참여",
    action: "응답하기",
  },
  {
    id: 8,
    title: "2026 서비스 만족도 조사",
    period: "2024-06-01 ~ 2024-06-30",
    status: "미참여",
    action: "응답하기",
  },
];

const MainContent = () => {
  const navigate = useNavigate();

  const onSurveyActionClick = (survey) => {
    switch (survey.action) {
      case "응답하기":
        navigate(`/surveys/${survey.id}/response`);
        break;

      case "응답 중":
        navigate(`/surveys/${survey.id}/response?mode=continue`);
        break;

      case "응답완료":
        navigate(`/surveys/${survey.id}/answer`);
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
      <ContentArea
        surveys={surveys}
        onSurveyActionClick={onSurveyActionClick}
      />
    </div>
  );
};

const Main = () => {
  return (
    <BrowserRouter>
      <MainContent />
    </BrowserRouter>
  );
};

export default Main;
