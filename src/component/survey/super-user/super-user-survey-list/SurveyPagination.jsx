import styles from "./css/superUserSurvey.module.css";

const Pagination = ({ pagination, onPageChange }) => {
  const pages = Array.from(
    { length: pagination.endPage - pagination.startPage + 1 },
    (_, index) => pagination.startPage + index,
  );

  return (
    <div className={styles.pagination}>
      <button
        type="button"
        disabled={!pagination.hasPrevPage}
        onClick={() => {
          onPageChange(pagination.currentPage - 1);
        }}
      >
        &lt;
      </button>
      {pages.map((page) => {
        return (
          <button
            type="button"
            key={page}
            onClick={() => {
              onPageChange(page);
            }}
          >
            {page}
          </button>
        );
      })}
      <button
        type="button"
        disabled={!pagination.hasNextPage}
        onClick={() => onPageChange(pagination.currentPage + 1)}
      >
        &gt;
      </button>
    </div>
  );
};

export default Pagination;
