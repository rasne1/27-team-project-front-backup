import styles from "./SurveyStatusModal.module.css";

const EmailPreview = () => {
  return (
    <div className={styles.emailPreview}>
      <h4 className={styles.emailPreviewTitle}>이메일 미리보기</h4>
      <div className={styles.emailPreviewBody}>
        <div className={styles.emailLeft}>
          <div className={styles.emailSubject}>제목: 설문 참여 안내</div>
          <div className={styles.emailContent}>
            <p>안녕하세요. 회원님</p>
            <p>설문에 참여해 주세요.</p>
            <p>아래 링크 클릭 시 설문 참여 페이지로 이동합니다</p>
          </div>
        </div>
        <div className={styles.emailRight}>
          <p className={styles.emailInfo}>
            이메일 내 '설문 참여 링크'를 클릭하면 자동 로그인되어 바로 설문 참여
            페이지로 이동합니다.
          </p>
        </div>
      </div>
    </div>
  );
};

export default EmailPreview;
