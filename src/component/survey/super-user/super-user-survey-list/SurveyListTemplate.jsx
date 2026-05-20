import { useEffect, useState } from "react";
import { surveyThunks } from "../../../../toolkit/slices/surveySlice";
import { useDispatch, useSelector } from "react-redux";
import TopArea from "./TopArea";
import TableArea from "./TableArea";
import Pagination from "./SurveyPagination";

const defaultSearchKeyword = {
  searchKeyword: "",
  svStatus: "",
  startDate: "",
  endDate: "",
};

const SurveyListTemplate = ({ envId }) => {
  const dispatch = useDispatch();
  const pagination = useSelector((store) => store.survey.pagination);
  const [searchKeyword, setSearchKeyword] = useState(defaultSearchKeyword);

  useEffect(() => {
    dispatch(surveyThunks.refresh({ envId, currentPage: 1, pageSize: 10 }));
  }, [dispatch, envId]);

  const onSearchHandler = (searchKeyword) => {
    setSearchKeyword(searchKeyword);
    dispatch(
      surveyThunks.refresh({
        ...searchKeyword,
        envId,
        currentPage: 1,
        pageSize: pagination.pageSize,
      }),
    );
  };
  const onPageChangeHandler = (currentPage) => {
    dispatch(
      surveyThunks.refresh({
        ...searchKeyword,
        envId,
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

export default SurveyListTemplate;
