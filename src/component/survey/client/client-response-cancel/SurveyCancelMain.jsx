import { useState } from "react";
import "./css/surveyCancelPage.css";
import WarningBox from "./WarningBox.jsx";
import CancelContentLayout from "./CancelContentLayout.jsx";

const SurveyCancelMain = ({ currentSurvey, onClose, onConfirm }) => {
  const [checked, setChecked] = useState(false);

  const modalSurvey = {
    title: currentSurvey.title,
    period: currentSurvey.period,
    status: "응답 취소",
  };

  const onConfirmClick = () => {
    if (!checked) {
      alert("응답 취소 동의 항목을 체크해주세요.");
      return;
    }

    onConfirm();
  };

  return (
    <div className="survey-cancel-modal-backdrop" onClick={onClose}>
      <div
        className="survey-cancel-modal-panel"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="survey-cancel-modal-header">
          <h2 className="page-title">응답 취소</h2>

          <button
            type="button"
            className="survey-cancel-modal-close"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        <WarningBox />

        <CancelContentLayout
          currentSurvey={modalSurvey}
          checked={checked}
          setChecked={setChecked}
          surveys={[modalSurvey]}
        />

        <div className="survey-cancel-modal-button-area">
          <button
            type="button"
            className="cancel-close-button"
            onClick={onClose}
          >
            닫기
          </button>

          <button
            type="button"
            className="cancel-confirm-button"
            disabled={!checked}
            onClick={onConfirmClick}
          >
            응답 취소
          </button>
        </div>
      </div>
    </div>
  );
};

export default SurveyCancelMain;
