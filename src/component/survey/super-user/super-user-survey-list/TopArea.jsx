import { useDispatch } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { surveyThunks } from "../../../../toolkit/slices/surveySlice";
import { useState } from "react";

const TopArea = ({ onSearch }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const [searchKeyword, setSearchKeyword] = useState({
    searchKeyword: "",
    svStatus: "",
    startDate: "",
    endDate: "",
  });

  const onCreateNewSurveyClickHandler = () => {
    const currentPath = location.pathname;

    // 예: /menu-2/EV-20260514-000003
    navigate(`${currentPath}/surveyCreate`);
  };

  const onSearchSubmitHandler = (e) => {
    e.preventDefault();
    dispatch(
      onSearch({
        ...searchKeyword,
        searchKeyword: searchKeyword.searchKeyword.trim(),
      }),
    );
  };

  const onSearchChangeHandler = (e) => {
    const { name, value } = e.target;
    setSearchKeyword((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="top-area">
      <form className="search-area" onSubmit={onSearchSubmitHandler}>
        <div className="filter-group">
          <label>상태</label>
          <select
            name="svStatus"
            value={searchKeyword.svStatus}
            onChange={onSearchChangeHandler}>
            <option value="">전체</option>
            <option value="1">작성중</option>
            <option value="2">진행중</option>
            <option value="3">완료</option>
          </select>
        </div>

        <input
          type="text"
          placeholder="설문명 검색"
          value={searchKeyword.searchKeyword}
          onChange={onSearchChangeHandler}
        />

        <div className="date-group">
          <label>기간</label>
          <input
            type="date"
            name="startDate"
            value={searchKeyword.startDate}
            onChange={onSearchChangeHandler}
          />
          <span>~</span>
          <input
            type="date"
            name="endDate"
            value={searchKeyword.endDate}
            onChange={onSearchChangeHandler}
          />
        </div>

        <button type="submit">검색</button>
      </form>

      <div className="button-area">
        <button
          type="button"
          className="register-button"
          onClick={onCreateNewSurveyClickHandler}>
          새 설문 등록
        </button>
        <button type="button" className="excel-button">
          엑셀 다운로드
        </button>
      </div>
    </div>
  );
};
export default TopArea;
