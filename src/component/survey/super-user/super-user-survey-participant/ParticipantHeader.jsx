import styles from "./Participant.module.css"; // CSS Module 임포트

const options = ["전체", "참여", "미참여"];

const ParticipantHeader = ({
  search,
  onSearchChange,
  onSearchButtonClick,
  onResetButtonClick,
}) => {
  const { participation, company, member } = search;

  return (
    <div className={styles.searchBar}>
      <div className={styles.searchField}>
        <span className={styles.searchLabel}>참여여부</span>
        <select
          className={styles.searchSelect}
          value={participation}
          onChange={(e) => onSearchChange("participation", e.target.value)}
        >
          {options.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.searchField}>
        <span className={styles.searchLabel}>참여 회사 명</span>
        <input
          className={styles.searchInput}
          type="text"
          placeholder="회사명을 입력하세요"
          value={company}
          onChange={(e) => onSearchChange("company", e.target.value)}
        />
      </div>

      <div className={styles.searchField}>
        <span className={styles.searchLabel}>회원명</span>
        <input
          className={styles.searchInput}
          type="text"
          placeholder="회원명을 입력하세요"
          value={member}
          onChange={(e) => onSearchChange("member", e.target.value)}
        />
      </div>

      <div className={styles.searchBtns}>
        <button
          className={`${styles.customBtn} ${styles.btnSearch}`}
          onClick={onSearchButtonClick}
        >
          검색
        </button>
        <button
          className={`${styles.customBtn} ${styles.btnReset}`}
          onClick={onResetButtonClick}
        >
          초기화
        </button>
      </div>
    </div>
  );
};

export default ParticipantHeader;
