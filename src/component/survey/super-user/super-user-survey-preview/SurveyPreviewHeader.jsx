import styles from "./css/surveyPreview.module.css";

const PreviewHeader = ({ surveyDetail }) => {
  return (
    <section className={styles.previewCard}>
      <div className={styles.previewTitleArea}>
        <h2>수요 설문 결과 미리보기</h2>
      </div>

      <table className={styles.previewInfoTable}>
        <tbody>
          <tr>
            <th>설문 부제목</th>
            <td>{surveyDetail?.svSubTitle}</td>
          </tr>

          <tr>
            <th>설문 제목</th>
            <td>{surveyDetail?.svTitle}</td>
          </tr>

          <tr>
            <th>설문 등록자</th>
            <td>{surveyDetail?.usrCreateId}</td>
          </tr>

          <tr>
            <th>설문 기간</th>
            <td>
              {surveyDetail?.svStartDate} ~ {surveyDetail?.svEndDate}
            </td>
          </tr>

          <tr>
            <th>보고서 개요</th>

            <td className={styles.overviewCell}>{surveyDetail?.svOverview}</td>
          </tr>
        </tbody>
      </table>
    </section>
  );
};

export default PreviewHeader;
