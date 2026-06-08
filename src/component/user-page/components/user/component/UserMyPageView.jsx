import styles from "../../../css/userPage.module.css";
import { UserSkillList } from "./UserSkillList.jsx";

export const UserMyPageView = ({ userInfo, onEdit }) => {
  const surveyHistory = userInfo?.surveyHistory ?? [];
  const passwordChangeHistory = userInfo?.passwordChangeHistory ?? [];

  const getSurveyTypeName = (envId) => {
    const map = {
      "070100": "demand",
      "070200": "pre",
      "070300": "post",
      "070400": "satisfaction",
    };
    return map[envId] ?? envId ?? "-";
  };

  return (
    <div className={styles.layout}>
      <div className={styles.header}>
        <div className={styles.infoGrid}>
          <div className={styles.infoItem}>
            <span className={styles.label}>아이디</span>
            <span className={styles.value}>{userInfo?.usrId || "-"}</span>
          </div>
          <div className={styles.infoItem}>
            <span className={styles.label}>회원명</span>
            <span className={styles.value}>{userInfo?.usrName || "-"}</span>
          </div>
          <div className={styles.infoItem}>
            <span className={styles.label}>회사명</span>
            <span className={styles.value}>
              {userInfo?.usrCompanyName || "-"}
            </span>
          </div>
          <div className={styles.infoItem}>
            <span className={styles.label}>이메일</span>
            <span className={styles.value}>{userInfo?.usrEmail || "-"}</span>
          </div>
        </div>
      </div>

      <div className={styles.divider} />

      <UserSkillList isEditing={false} />

      <div className={styles.divider} />

      <section className={styles.tableSection}>
        <h2 className={styles.sectionTitle}>참여 설문</h2>
        <div className={`${styles.tableArea} ${styles.tableScroll}`}>
          <table>
            <thead>
              <tr>
                <th>순번</th>
                <th>설문명</th>
                <th>설문 유형</th>
                <th>설문 기간</th>
                <th>비고</th>
              </tr>
            </thead>
            <tbody>
              {surveyHistory.length === 0 ? (
                <tr>
                  <td colSpan={5}>참여한 설문조사가 없습니다.</td>
                </tr>
              ) : (
                surveyHistory.map((survey, index) => (
                  <tr key={survey.svId}>
                    <td>{surveyHistory.length - index}</td>
                    <td>{survey.svTitle}</td>
                    <td>{getSurveyTypeName(survey.envId)}</td>
                    <td>
                      {survey.svStartDate} - {survey.svEndDate}
                    </td>
                    <td></td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      <div className={styles.divider} />

      <section className={styles.tableSection}>
        <h2 className={styles.sectionTitle}>비밀번호 변경 이력</h2>
        <div className={`${styles.tableArea} ${styles.tableScroll}`}>
          <table>
            <thead>
              <tr>
                <th>순번</th>
                <th>변경일</th>
                <th>변경자</th>
                <th>변경 사유</th>
              </tr>
            </thead>
            <tbody>
              {passwordChangeHistory.length === 0 ? (
                <tr>
                  <td colSpan={4}>변경 내역이 없습니다.</td>
                </tr>
              ) : (
                passwordChangeHistory.map((history, index) => (
                  <tr key={history.pchId}>
                    <td>{index + 1}</td>
                    <td>{history.pchDate}</td>
                    <td>{history.pchEditor}</td>
                    <td>{history.pchReason}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      <div className={styles.divider} />

      <div className={styles.buttonGroup}>
        <button className="ok-btn" onClick={onEdit}>
          수정
        </button>
      </div>
    </div>
  );
};
