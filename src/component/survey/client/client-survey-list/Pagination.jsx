const Pagination = ({ pagination, onPageClick }) => {
  // console.log("Pagination props:", pagination);
  return (
    <div className="pagination">
      {pagination.hasPrevPage && (
        <button
          type="button"
          onClick={() => onPageClick(pagination.currentPage - 1)}
        >
          이전
        </button>
      )}

      {pagination.startPage > 0 &&
        Array.from(
          {
            length: pagination.endPage - pagination.startPage + 1,
          },
          (_, index) => pagination.startPage + index,
        ).map((page) => (
          <button
            key={page}
            type="button"
            className={pagination.currentPage === page ? "active" : ""}
            onClick={() => onPageClick(page)}
          >
            {page}
          </button>
        ))}

      {pagination.hasNextPage && (
        <button
          type="button"
          onClick={() => onPageClick(pagination.currentPage + 1)}
        >
          다음
        </button>
      )}
    </div>
  );
};

export default Pagination;
