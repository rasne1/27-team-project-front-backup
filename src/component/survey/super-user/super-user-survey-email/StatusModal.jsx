import EmailPreview from "./EmailPreview.jsx";
import styles from "./SurveyStatusModal.module.css";

const StatusModal = ({
  currentStatus,
  nextStatus,
  onConfirmButtonClick,
  onCancelButtonClick,
}) => {
  return (
    <div className={styles.modalOverlay} onClick={onCancelButtonClick}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <h3 className={styles.modalTitle}>설문 상태 변경 확인</h3>

        <div className={styles.statusTransition}>
          <div className={styles.statusItem}>
            <span className={styles.statusLabel}>현재 상태</span>
            <span
              className={`${styles.statusBadge} ${styles[`status-${currentStatus}`]}`}
            >
              {currentStatus}
            </span>
          </div>
          <span className={styles.transitionArrow}>→</span>
          <div className={styles.statusItem}>
            <span className={styles.statusLabel}>변경 대상 상태</span>
            <span
              className={`${styles.statusBadge} ${styles[`status-${nextStatus}`]}`}
            >
              {nextStatus}
            </span>
          </div>
        </div>

        {nextStatus === "진행중" && (
          <>
            <div className={styles.warningBox}>
              <span className={styles.warningIcon}>⚠</span>
              <span className={styles.warningInfo}>
                진행중으로 변경 시, 등록된 모든 회원에게 설문 참여 안내 이메일이
                발송됩니다.
                <br />
                이메일 발송 후에는 설문 내용을 수정할 수 없습니다.
              </span>
            </div>
            <EmailPreview />
          </>
        )}

        {nextStatus === "완료" && (
          <div className={`${styles.warningBox} ${styles.infoBox}`}>
            <span className={styles.warningIcon}>ℹ</span>
            <span className={styles.warningInfo}>
              완료 상태로 변경 시 설문 참여가 마감됩니다. 이후 설문을 다시
              진행하려면 새 설문을 등록해야 합니다.
            </span>
          </div>
        )}

        <div className={styles.modalActions}>
          <button
            className={`${styles.customBtn} ${styles.btnCancel}`}
            onClick={onCancelButtonClick}
          >
            취소
          </button>
          <button
            className={`${styles.customBtn} ${styles.btnConfirm}`}
            onClick={onConfirmButtonClick}
          >
            {nextStatus === "진행중" ? "상태 변경 및 이메일 발송" : "상태 변경"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default StatusModal;
