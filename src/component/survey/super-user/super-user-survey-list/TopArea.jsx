import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import { fetchSurveyExcel } from "../../../../https/survey/surveyFetch";
import styles from "./css/superUserSurvey.module.css";

const TopArea = ({ onSearch, envCondition, pagination }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchKeyword, setSearchKeyword] = useState({
    searchKeyword: "",
    svStatus: "",
    startDate: "",
    endDate: "",
  });

  const onCreateNewSurveyClickHandler = () => {
    const currentPath = location.pathname;
    navigate(`${currentPath}/surveyCreate`);
  };

  const onSearchSubmitHandler = (e) => {
    e.preventDefault();
    onSearch({
      ...searchKeyword,
      searchKeyword: searchKeyword.searchKeyword.trim(),
    });
  };

  const onSearchChangeHandler = (e) => {
    const { name, value } = e.target;
    setSearchKeyword((prev) => ({ ...prev, [name]: value }));
  };

  const onExcelDownloadHandler = async () => {
    try {
      const blob = await fetchSurveyExcel({
        ...searchKeyword,
        ...envCondition,
        currentPage: pagination.currentPage,
        pageSize: pagination.pageSize,
      });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "설문목록.xlsx";
      a.click();
      window.URL.revokeObjectURL(url);
    } catch (e) {
      alert("엑셀 다운로드 실패");
    }
  };

  return (
    <div className={styles.topArea}>
      <form className={styles.searchArea} onSubmit={onSearchSubmitHandler}>
        <div className={styles.leftFilterControls}>
          <div className={styles.filterGroup}>
            <label>상태</label>
            <select
              name="svStatus"
              value={searchKeyword.svStatus}
              onChange={onSearchChangeHandler}
            >
              <option value="">전체</option>
              <option value="1">작성중</option>
              <option value="2">진행중</option>
              <option value="3">완료</option>
            </select>
          </div>

          <input
            type="text"
            placeholder="설문명 검색"
            name="searchKeyword"
            value={searchKeyword.searchKeyword}
            onChange={onSearchChangeHandler}
            className={styles.searchInput}
          />

          <div className={styles.dateGroup}>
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
          <button type="submit" className={styles.searchBtn}>
            검색
          </button>
        </div>

        <div className={styles.buttonArea}>
          <button
            type="button"
            className={styles.registerButton}
            onClick={onCreateNewSurveyClickHandler}
          >
            새 설문 등록
          </button>
          <button
            type="button"
            className={styles.excelButton}
            onClick={onExcelDownloadHandler}
          >
            엑셀 다운로드
          </button>
        </div>
      </form>
    </div>
  );
};

export default TopArea;
