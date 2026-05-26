import styles from "./css/gridTable.module.css";
import { Pagination } from "./Pagination.jsx";

export const GridTable = ({
  columns,
  data,
  paginationInfo,
  onPageChange,
  onPageSizeChange,
}) => {
  const gridLayoutTemplate = {
    gridTemplateColumns: `repeat(${columns.length}, minmax(0, 1fr))`,
  };

  return (
    <>
      {paginationInfo && (
        <Pagination
          totalCount={paginationInfo.totalCount}
          currentPage={paginationInfo.currentPage}
          pageSize={paginationInfo.pageSize}
          onPageChange={onPageChange}
          onPageSizeChange={onPageSizeChange}
        />
      )}

      <div className={styles.tableContainer}>
        <div className={styles.headerRow} style={gridLayoutTemplate}>
          {columns.map((column, index) => (
            <div key={index} className={styles.headerCell}>
              {column}
            </div>
          ))}
        </div>

        <div className={styles.tableBody}>
          {data.map((row, rowIndex) => (
            <div
              key={rowIndex}
              className={styles.bodyRow}
              style={gridLayoutTemplate}
            >
              {Object.values(row).map((cellValue, cellIndex) => (
                <div key={cellIndex} className={styles.bodyCell}>
                  {cellValue}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </>
  );
};
