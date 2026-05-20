import { useEffect, useState } from "react";
import { surveyThunks } from "../../../../toolkit/slices/surveySlice";
import { useDispatch, useSelector } from "react-redux";
import { NavLink } from "react-router-dom";

import TopArea from "./TopArea";
import TableArea from "./TableArea";
import Pagination from "./SurveyPagination";

const defaultSearchKeyword = {
  searchKeyword: "",
  svStatus: "",
  startDate: "",
  endDate: "",
};

const SurveyListTemplate = ({ envId, envIds }) => {
  const dispatch = useDispatch();
  const pagination = useSelector((store) => store.survey.pagination);
  const [searchKeyword, setSearchKeyword] = useState(defaultSearchKeyword);

  const envCondition = envIds ? { envIds } : { envId };

  useEffect(() => {
    dispatch(
      surveyThunks.refresh({
        ...envCondition,
        currentPage: 1,
        pageSize: 10,
      }),
    );
  }, [dispatch, envId, envIds]);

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
    <div className="wrapper">
      <span>임시 이동 버튼</span>
      <nav>
        <NavLink to="/survey-list/demand">수요조사</NavLink>
        <NavLink to="/survey-list/prepost">사전사후</NavLink>
        <NavLink to="/survey-list/satisfaction">만족도</NavLink>
      </nav>
      <TopArea onSearch={onSearchHandler} />
      <TableArea />
      <Pagination pagination={pagination} onPageChange={onPageChangeHandler} />
    </div>
  );
};

export default SurveyListTemplate;
