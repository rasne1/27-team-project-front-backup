import styles from "./Participant.module.css"; // CSS Module 임포트

const ParticipantList = ({ data, startIndex, sort, onSortButtonClick }) => {
  const getSortIcon = (field) => {
    if (sort.field !== field) return "⇅";
    return sort.direction === "asc" ? "▲" : "▼";
  };

  return (
    <table className={styles.participantTable}>
      <thead>
        <tr>
          <th>순번</th>
          <th>참여 회사명</th>
          <th>
            회원명
            <button
              className={styles.btnSort}
              onClick={() => onSortButtonClick("member")}
            >
              {getSortIcon("member")}
            </button>
          </th>
          <th>
            설문 참여 여부
            <button
              className={styles.btnSort}
              onClick={() => onSortButtonClick("participated")}
            >
              {getSortIcon("participated")}
            </button>
          </th>
          <th>
            참여일시
            <button
              className={styles.btnSort}
              onClick={() => onSortButtonClick("date")}
            >
              {getSortIcon("date")}
            </button>
          </th>
        </tr>
      </thead>
      <tbody>
        {data.map((row, index) => {
          const isNotParticipated = !row.participated;
          return (
            <tr
              key={`${row.id}-${index}`}
              className={isNotParticipated ? styles.noParticipate : ""}
            >
              <td>{startIndex + index + 1}</td>
              <td>{row.company}</td>
              <td>{row.member}</td>
              <td>{isNotParticipated ? "미참여" : "참여"}</td>
              <td>{row.date}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
};

export default ParticipantList;
