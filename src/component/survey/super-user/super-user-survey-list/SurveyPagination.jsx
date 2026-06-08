import styles from "./css/superUserSurvey.module.css";

const Pagination = ({ pagination, onPageChange }) => {
  const pages = Array.from(
    { length: pagination.endPage - pagination.startPage + 1 },
    (_, index) => pagination.startPage + index,
  );

  const totalPages = pagination.totalPages || pagination.endPage;

  return (
    <div className={styles.pagination}>
      <button
        type="button"
        className={styles.btnPage}
        disabled={pagination.currentPage === 1}
        onClick={() => onPageChange(1)}
      >
        &lt;&lt;
      </button>
      <button
        type="button"
        className={styles.btnPage}
        disabled={!pagination.hasPrevPage}
        onClick={() => onPageChange(pagination.currentPage - 1)}
      >
        &lt;
      </button>
      {pages.map((page) => (
        <button
          type="button"
          key={page}
          className={`${styles.btnPage} ${pagination.currentPage === page ? styles.active : ""}`}
          onClick={() => onPageChange(page)}
        >
          {page}
        </button>
      ))}

      <button
        type="button"
        className={styles.btnPage}
        disabled={!pagination.hasNextPage}
        onClick={() => onPageChange(pagination.currentPage + 1)}
      >
        &gt;
      </button>
      <button
        type="button"
        className={styles.btnPage}
        disabled={pagination.currentPage === totalPages}
        onClick={() => onPageChange(totalPages)}
      >
        &gt;&gt;
      </button>
    </div>
  );
};

export default Pagination;
