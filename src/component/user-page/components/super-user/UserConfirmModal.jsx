import { useState } from "react";
import { MessageInput } from "../../../template/MessageInput";
import styles from "../../css/userPage.module.css";
export const UserConfirmModal = ({
  title,
  reason,
  onCancelHandler,
  onOkHandler,
  setReason,
  errorMessage,
}) => {
  return (
    <div>
      <div className={styles.modalOverlay}>
        <div className={styles.modalContainer}>
          <MessageInput
            value={reason}
            placeholder="다운로드 사유를 작성해주세요."
            onChange={(e) => setReason(e.target.value)}
            message={errorMessage ? { error: true, content: errorMessage } : ""}
          />
          <div>
            <button className="cancel-btn" onClick={onCancelHandler}>
              취소
            </button>
            <button className="ok-btn" onClick={onOkHandler}>
              확인
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
