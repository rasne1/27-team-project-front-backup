import { useEffect, useState } from "react";
import "./SurveyStatusModal.css";
import SurveyHeader from "./SurveyHeader.jsx";
import SurveySection from "./SurveySection.jsx";
import SurveyFooter from "./SurveyFooter.jsx";
import StatusModal from "./StatusModal.jsx";
import { useSelector } from "react-redux";

const statusFlow = ["작성중", "진행중", "완료"];

const getNextStatus = (current) => {
  const idx = statusFlow.indexOf(current);
  return idx < statusFlow.length - 1 ? statusFlow[idx + 1] : null;
};

const SurveyPage = () => {
  // useEffect({
  //   surveyThunk.selectOne(
  //     indexedDB;
  //   );
  // });

  const data = "1";
  if (!data) {
    return <div>데이터를 불러오는 중입니다.</div>;
  }

  const [{ currentStatus, isModalOpen }, setSurveyState] = useState({
    currentStatus: "작성중",
    isModalOpen: false,
  });

  const nextStatus = getNextStatus(currentStatus);

  const onNextStatusButtonClickHandler = () => {
    setSurveyState((prevData) => ({ ...prevData, isModalOpen: true }));
  };

  const onConfirmButtonClickHandler = () => {
    setSurveyState((prevData) => ({
      ...prevData,
      currentStatus: nextStatus,
      isModalOpen: false,
    }));
  };

  const onCancelButtonClickHandler = () => {
    setSurveyState((prevData) => ({ ...prevData, isModalOpen: false }));
  };

  return (
    <div className="page">
      <SurveyHeader surveyName="설문명~~" currentStatus={currentStatus} />
      <SurveySection />
      <SurveyFooter
        nextStatus={nextStatus}
        onNextStatusButtonClick={onNextStatusButtonClickHandler}
      />
      {isModalOpen && (
        <StatusModal
          currentStatus={currentStatus}
          nextStatus={nextStatus}
          onConfirmButtonClick={onConfirmButtonClickHandler}
          onCancelButtonClick={onCancelButtonClickHandler}
        />
      )}
    </div>
  );
};

export default SurveyPage;
