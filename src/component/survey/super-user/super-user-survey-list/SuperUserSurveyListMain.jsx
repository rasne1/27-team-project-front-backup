import { useDispatch, useSelector } from "react-redux";
import "./css/superUserSurveyModule.css";
import Pagination from "./Pagination.jsx";
import TableArea from "./TableArea.jsx";
import TopArea from "./TopArea.jsx";
import { useEffect, useState } from "react";
import { surveyThunks } from "../../../../toolkit/slices/surveySlice";
import { current } from "@reduxjs/toolkit";

const defaultSearchKeyword = {
  searchKeyword: "",
  svStatus: "",
  startDate: "",
  endDate: "",
};

const SuperUserSurveyListMain = () => {
  const dispatch = useDispatch();
  const pagination = useSelector((store) => store.survey.pagination);
  const [searchKeyword, setSearchKeyword] = useState(defaultSearchKeyword);

  useEffect(() => {
    dispatch(surveyThunks.refresh({ currentPage: 1, pageSize: 10 }));
  }, [dispatch]);

  const onSearchHandler = (searchKeyword) => {
    setSearchKeyword(searchKeyword);
    dispatch(
      surveyThunks.refresh({
        ...searchKeyword,
        currentPage: 1,
        pageSize: pagination.pageSize,
      }),
    );
  };

  const onPageChangeHandler = (currentPage) => {
    dispatch(
      surveyThunks.refresh({
        ...searchKeyword,
        currentPage,
        pageSize: pagination.pageSize,
      }),
    );
  };

  return (
    <div className="wrapper">
      <TopArea onSearch={onSearchHandler} />
      <TableArea />
      <Pagination pagination={pagination} onPageChange={onPageChangeHandler} />
    </div>
  );
};

export default SuperUserSurveyListMain;
