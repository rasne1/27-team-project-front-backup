import styles from "./css/surveyPreview.module.css";

const PreviewParticipationTable = ({ participationData }) => {
  return (
    <section className={styles.previewSectionArea}>
      <div className={styles.previewSectionTitle}>전체 모집단 참여율</div>

      <table className={`${styles.previewTable} ${styles.textCenterTable}`}>
        <thead>
          <tr>
            <th>구분</th>
            <th>유효 모집단</th>
            <th>조사 참여자</th>
            <th>참여율(%)</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>참여기업</td>
            <td>{participationData.totalTarget}</td>
            <td>{participationData.completedCount}</td>
            <td>{participationData.participationRate}%</td>
          </tr>
        </tbody>
      </table>
    </section>
  );
};

export default PreviewParticipationTable;
