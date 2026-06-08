import style from "./css/pagination.module.css";

export const Pagination = ({
  totalCount,
  currentPage,
  pageSize,
  onPageChange,
  onPageSizeChange,
  totalCountUnit = "명",
  totalCountLabel = "관리자",
}) => {
  const pageBlockSize = 5;
  const totalPages = Math.ceil(totalCount / pageSize) || 1;

  const currentBlock = Math.floor((currentPage - 1) / pageBlockSize);
  const startPage = currentBlock * pageBlockSize + 1;
  const endPage = Math.min(startPage + pageBlockSize - 1, totalPages);

  const pageNumbers = [];
  for (let i = startPage; i <= endPage; i++) {
    pageNumbers.push(i);
  }

  return (
    <div className={style.paginationLayout}>
      <span className={style.totalCount}>
        총 {totalCount}
        {totalCountUnit}의 {totalCountLabel}가 조회되었습니다.
      </span>

      <div className={style.paginationBtnArea}>
        <button onClick={() => onPageChange(1)} disabled={currentPage === 1}>
          &lt;&lt;
        </button>

        <button
          onClick={() => onPageChange(startPage - 1)}
          disabled={startPage === 1}
        >
          &lt;
        </button>

        {pageNumbers.map((page) => (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            style={{ fontWeight: currentPage === page ? "bold" : "normal" }}
          >
            {page}
          </button>
        ))}

        <button
          onClick={() => onPageChange(endPage + 1)}
          disabled={endPage === totalPages}
        >
          &gt;
        </button>

        <button
          onClick={() => onPageChange(totalPages)}
          disabled={currentPage === totalPages}
        >
          &gt;&gt;
        </button>
      </div>

      <select
        value={pageSize}
        onChange={(e) => onPageSizeChange(Number(e.target.value))}
        className={style.pageSizeSelect}
      >
        <option value={10}>10명씩 보기</option>
        <option value={20}>20명씩 보기</option>
        <option value={50}>50명씩 보기</option>
      </select>
    </div>
  );
};
