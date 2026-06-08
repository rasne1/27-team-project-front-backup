import styles from "../faq/css/Faq.module.css";
export const FaqConfirmModal = ({
  title,
  content,
  onCancelHandler,
  onOkHandler,
  type,
}) => {
  return (
    <div>
      <div className={styles.modalOverlay}>
        <div className={styles.modalContainer}>
          <h3>{title}</h3>
          <div>{typeof content === "object" ? content?.message : content}</div>
          {type === "error" ? (
            <button className="ok-btn" onClick={onCancelHandler}>
              확인
            </button>
          ) : (
            <div>
              <button className="cancel-btn" onClick={onCancelHandler}>
                취소
              </button>
              <button className="ok-btn" onClick={onOkHandler}>
                확인
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
