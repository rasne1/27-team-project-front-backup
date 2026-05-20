import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import "./SurveyStatusModal.css";
import SurveyHeader from "./SurveyHeader.jsx";
import SurveySection from "./SurveySection.jsx";
import SurveyFooter from "./SurveyFooter.jsx";
import StatusModal from "./StatusModal.jsx";
import { surveyThunks } from "../../../../toolkit/slices/surveySlice.js";

const statusFlow = ["작성중", "진행중", "완료"];

const statusMap = {
  1: "작성중",
  2: "진행중",
  3: "완료",
};

const getNextStatus = (current) => {
  const idx = statusFlow.indexOf(current);
  return idx < statusFlow.length - 1 ? statusFlow[idx + 1] : null;
};

const SurveyPage = () => {
  const dispatch = useDispatch();
  const { selectedSurveyId, surveyDetail } = useSelector(
    (state) => state.survey,
  );

  const [{ currentStatus, isModalOpen }, setSurveyState] = useState({
    currentStatus: "작성중",
    isModalOpen: false,
  });

  useEffect(() => {
    // 임시 테스트용 - 나중에 삭제
    const testId = "SV-20260514-000001";
    dispatch(surveyThunks.getSurveyDetail(testId));
    dispatch(surveyThunks.getSurveyQuestions(testId));
  }, []);
  //   useEffect(() => {
  //   if (selectedSurveyId) {
  //     dispatch(surveyThunks.getSurveyDetail(selectedSurveyId));
  //     dispatch(surveyThunks.getSurveyQuestions(selectedSurveyId));
  //   }
  // }, [selectedSurveyId]);

  useEffect(() => {
    if (surveyDetail?.svStatus) {
      setSurveyState((prevData) => ({
        ...prevData,
        currentStatus: statusMap[surveyDetail.svStatus] ?? "작성중",
      }));
    }
  }, [surveyDetail]);

  const nextStatus = getNextStatus(currentStatus);

  const onNextStatusButtonClickHandler = () => {
    setSurveyState((prevData) => ({ ...prevData, isModalOpen: true }));
  };

  const onConfirmButtonClickHandler = () => {
    // 진행중으로 변경할 때 이메일 발송
    if (nextStatus === "진행중") {
      dispatch(surveyThunks.sendSurveyEmail(selectedSurveyId, true));
    }

    setSurveyState((prevData) => ({
      ...prevData,
      currentStatus: nextStatus,
      isModalOpen: false,
    }));

    console.log("상태 변경:", nextStatus);
  };

  const onCancelButtonClickHandler = () => {
    setSurveyState((prevData) => ({ ...prevData, isModalOpen: false }));
  };

  return (
    <div className="page">
      <SurveyHeader
        surveyName={surveyDetail?.svTitle ?? "설문명"}
        currentStatus={currentStatus}
      />
      <SurveySection
        surveyDetail={surveyDetail}
        currentStatus={currentStatus}
      />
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
