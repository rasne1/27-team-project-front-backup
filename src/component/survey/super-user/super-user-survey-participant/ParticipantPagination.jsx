import styles from "./Participant.module.css";

const pageOption = [10, 30, 50, 100];

const ParticipantPagination = ({
  currentPage,
  totalPages,
  pageSize,
  onPageChange,
  onPageSizeChange,
}) => {
  const pages = [];
  for (let i = 1; i <= totalPages; i++) {
    pages.push(i);
  }

  return (
    <div className={styles.paginationBar}>
      <div className={styles.pageSizeSelect}>
        <select
          className={styles.searchSelect}
          value={pageSize}
          onChange={(e) => onPageSizeChange(e.target.value)}
        >
          {pageOption.map((size) => (
            <option key={size} value={size}>
              {size}개씩 보기
            </option>
          ))}
        </select>
      </div>

      <div className={styles.pageBtns}>
        <button
          className={styles.pageBtn}
          onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        >
          {"<"}
        </button>

        {pages.map((nowPage) => (
          <button
            key={nowPage}
            className={styles.pageBtn}
            onClick={() => onPageChange(nowPage)}
          >
            {nowPage}
          </button>
        ))}

        <button
          className={styles.pageBtn}
          onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
        >
          {">"}
        </button>
      </div>
    </div>
  );
};

export default ParticipantPagination;
