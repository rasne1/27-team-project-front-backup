import { useState } from "react";
import "./css/surveyCancelPage.css";
import WarningBox from "./WarningBox.jsx";
import CancelContentLayout from "./CancelContentLayout.jsx";

const surveys = [
  {
    id: 1,
    title: "2026 서비스 만족도 조사",
    status: "응답 취소",
  },
  {
    id: 2,
    title: "사내 복지 개선 의견 조사",
    status: "응답 중",
  },
  {
    id: 3,
    title: "근무 환경 만족도 조사",
    status: "응답 완료",
  },
  {
    id: 4,
    title: "사무실 이전 선호도 조사",
    status: "응답 취소",
  },
];

const SurveyCancelPage = () => {
  const [checked, setChecked] = useState(true);

  const currentSurvey = {
    title: "2026 서비스 만족도 조사",
    period: "2024-05-20 ~ 2024-06-30",
    status: "응답 취소",
  };

  const getStatusClassName = (status) => {
    switch (status) {
      case "응답 취소":
        return "canceled";
      case "응답 중":
        return "progress";
      case "응답 완료":
        return "completed";
      default:
        return "";
    }
  };

  return (
    <div className="survey-cancel-wrapper">
      <h2 className="page-title">응답 취소</h2>
      <WarningBox />

      <CancelContentLayout
        currentSurvey={currentSurvey}
        checked={checked}
        setChecked={setChecked}
        surveys={surveys}
        getStatusClassName={getStatusClassName}
      />
    </div>
  );
};

export default SurveyCancelPage;
