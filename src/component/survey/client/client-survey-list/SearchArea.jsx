const SearchArea = ({
  searchCondition,
  setSearchCondition,
  onSearchClick,
  onKeywordKeyDown,
}) => {
  const onSearchIconKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      onSearchClick();
    }
  };

  return (
    <div className="search-area">
      <select
        className="status-select"
        value={searchCondition.trgtYn}
        onChange={(e) =>
          setSearchCondition((prev) => ({
            ...prev,
            trgtYn: e.target.value,
          }))
        }
      >
        <option value="">전체 상태</option>
        <option value="N">미참여</option>
        <option value="I">응답 중</option>
        <option value="Y">응답 완료</option>
        <option value="C">응답 취소</option>
      </select>

      <div className="date-group">
        <label>기간</label>

        <input
          type="date"
          value={searchCondition.startDate}
          onChange={(e) =>
            setSearchCondition((prev) => ({
              ...prev,
              startDate: e.target.value,
            }))
          }
        />

        <span>~</span>

        <input
          type="date"
          value={searchCondition.endDate}
          onChange={(e) =>
            setSearchCondition((prev) => ({
              ...prev,
              endDate: e.target.value,
            }))
          }
        />
      </div>

      <div className="search-input-wrap">
        <input
          type="text"
          placeholder="설문 제목 검색"
          value={searchCondition.keyword}
          onChange={(e) =>
            setSearchCondition((prev) => ({
              ...prev,
              keyword: e.target.value,
            }))
          }
          onKeyDown={onKeywordKeyDown}
        />

        <span
          className="search-icon"
          role="button"
          tabIndex={0}
          onClick={onSearchClick}
          onKeyDown={onSearchIconKeyDown}
        >
          ⌕
        </span>
      </div>
    </div>
  );
};

export default SearchArea;
