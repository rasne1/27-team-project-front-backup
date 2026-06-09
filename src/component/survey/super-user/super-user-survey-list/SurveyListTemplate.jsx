import { useEffect, useState } from "react";
import { surveyThunks } from "../../../../toolkit/slices/surveySlice";
import { useDispatch, useSelector } from "react-redux";
import { NavLink, Navigate } from "react-router-dom";
import styles from "./css/superUserSurvey.module.css";

import TopArea from "./TopArea";
import TableArea from "./TableArea";
import Pagination from "./SurveyPagination";
import { jwtDecode } from "jwt-decode";

const defaultSearchKeyword = {
  searchKeyword: "",
  svStatus: "",
  startDate: "",
  endDate: "",
};

const SurveyListTemplate = ({ envId, envIds }) => {
  const dispatch = useDispatch();
  const token =
    useSelector((store) => store.loginInfo.token) ||
    sessionStorage.getItem("accessToken");
  const pagination = useSelector((store) => store.survey.pagination);
  const [searchKeyword, setSearchKeyword] = useState(defaultSearchKeyword);

  const allowedRoles = ["020100", "020200"];
  let canAccess = false;

  try {
    const payload = token ? jwtDecode(token) : null;
    canAccess = payload?.roles?.some((role) => allowedRoles.includes(role));
  } catch {
    canAccess = false;
  }

  const envCondition = envIds ? { envIds } : { envId };

  useEffect(() => {
    if (!canAccess) {
      return;
    }

    dispatch(
      surveyThunks.refresh({
        ...envCondition,
        currentPage: 1,
        pageSize: 10,
      }),
    );
  }, [dispatch, envId, envIds, canAccess]);

  if (!canAccess) {
    return <Navigate to="/" replace />;
  }

  const onSearchHandler = (searchKeyword) => {
    setSearchKeyword(searchKeyword);
    dispatch(
      surveyThunks.refresh({
        ...searchKeyword,
        ...envCondition,
        currentPage: 1,
        pageSize: pagination.pageSize,
      }),
    );
  };

  const onPageChangeHandler = (currentPage) => {
    dispatch(
      surveyThunks.refresh({
        ...searchKeyword,
        ...envCondition,
        currentPage,
        pageSize: pagination.pageSize,
      }),
    );
  };

  return (
    <div className={styles.wrapper}>
      <nav className={styles.tabNav}>
        <NavLink
          to="/survey-list/demand"
          className={({ isActive }) =>
            isActive ? `${styles.tabLink} ${styles.activeTab}` : styles.tabLink
          }
        >
          수요조사
        </NavLink>
        <NavLink
          to="/survey-list/prepost"
          className={({ isActive }) =>
            isActive ? `${styles.tabLink} ${styles.activeTab}` : styles.tabLink
          }
        >
          사전사후
        </NavLink>
        <NavLink
          to="/survey-list/satisfaction"
          className={({ isActive }) =>
            isActive ? `${styles.tabLink} ${styles.activeTab}` : styles.tabLink
          }
        >
          만족도
        </NavLink>
      </nav>

      <TopArea
        onSearch={onSearchHandler}
        envCondition={envCondition}
        pagination={pagination}
      />
      <TableArea />
      <Pagination pagination={pagination} onPageChange={onPageChangeHandler} />
    </div>
  );
};

export default SurveyListTemplate;
