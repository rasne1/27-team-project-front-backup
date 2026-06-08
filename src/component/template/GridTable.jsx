import styles from "./css/gridTable.module.css";
import { Pagination } from "./Pagination.jsx";

export const GridTable = ({
  columns,
  data,
  paginationInfo,
  totalCountUnit = "명",
  totalCountLabel = "관리자",
  onPageChange,
  onPageSizeChange,
  onRowClick,
  selectable = false,
  isAllChecked = false,
  isAllCheckDisabled = false,
  isRowChecked,
  isRowSelectable,
  onAllCheckedChange,
  onRowCheckedChange,
}) => {
  const gridLayoutTemplate = {
    gridTemplateColumns: selectable
      ? `48px repeat(${columns.length}, minmax(0, 1fr))`
      : `repeat(${columns.length}, minmax(0, 1fr))`,
  };

  return (
    <div className={styles.gridTableLayout}>
      {paginationInfo && (
        <div className={styles.paginationArea}>
          <Pagination
            totalCount={paginationInfo.totalCount}
            currentPage={paginationInfo.currentPage}
            pageSize={paginationInfo.pageSize}
            totalCountLabel={totalCountLabel}
            totalCountUnit={totalCountUnit}
            onPageChange={onPageChange}
            onPageSizeChange={onPageSizeChange}
          />
        </div>
      )}

      <div className={styles.tableScrollBlock}>
        <div className={styles.tableContainer}>
          <div className={styles.headerRow} style={gridLayoutTemplate}>
            {selectable && (
              <div className={`${styles.headerCell} ${styles.checkboxCell}`}>
                <label className={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    aria-label="전체 선택"
                    checked={isAllChecked}
                    disabled={isAllCheckDisabled}
                    onChange={(event) =>
                      onAllCheckedChange?.(event.target.checked)
                    }
                  />
                </label>
              </div>
            )}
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
                onClick={(event) => {
                  if (event.target.closest('input[type="checkbox"]')) {
                    return;
                  }
                  onRowClick?.(row, rowIndex);
                }}
              >
                {selectable && (
                  <div
                    className={`${styles.bodyCell} ${styles.checkboxCell}`}
                    onClick={(event) => event.stopPropagation()}
                  >
                    <label className={styles.checkboxLabel}>
                      <input
                        type="checkbox"
                        aria-label={`${rowIndex + 1}행 선택`}
                        checked={isRowChecked?.(row, rowIndex) || false}
                        disabled={
                          isRowSelectable
                            ? !isRowSelectable(row, rowIndex)
                            : false
                        }
                        onChange={(event) =>
                          onRowCheckedChange?.(
                            event.target.checked,
                            row,
                            rowIndex,
                          )
                        }
                      />
                    </label>
                  </div>
                )}
                {Object.values(row).map((cellValue, cellIndex) => (
                  <div key={cellIndex} className={styles.bodyCell}>
                    {cellValue}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
