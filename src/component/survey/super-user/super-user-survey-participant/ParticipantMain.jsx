import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import styles from "./Participant.module.css";
import ParticipantPagination from "./ParticipantPagination.jsx";
import ParticipantHeader from "./ParticipantHeader.jsx";
import ParticipantList from "./ParticipantList.jsx";
import {
  surveyActions,
  surveyThunks,
} from "../../../../toolkit/slices/surveySlice.js";
import { useParams } from "react-router-dom";

const defaultSearch = {
  participation: "전체",
  company: "",
  member: "",
};

const ParticipantMain = () => {
  const dispatch = useDispatch();
  const { svId } = useParams();
  const { surveyDetail, participants, loading, error } = useSelector(
    (state) => state.survey,
  );
  // console.log("=== [1] Redux Store 원본 데이터 ===");
  // console.log("svId (URL 파라미터):", svId);
  // console.log("participants:", participants);
  // console.log("loading 상태:", loading);

  useEffect(() => {
    if (svId) {
      dispatch(surveyActions.selectSurvey(svId));
      dispatch(surveyThunks.getSurveyDetail(svId));
      dispatch(surveyThunks.getParticipantList(svId));
    }
  }, [svId, dispatch]);

  const [{ search, appliedSearch, pageSize, currentPage, sort }, setListState] =
    useState({
      search: defaultSearch,
      appliedSearch: defaultSearch,
      pageSize: 10,
      currentPage: 1,
      sort: { field: "company", direction: "asc" },
    });

  const onSearchChangeHandler = (field, value) => {
    setListState((prevData) => ({
      ...prevData,
      search: { ...prevData.search, [field]: value },
    }));
  };

  const onSearchButtonClickHandler = () => {
    setListState((prevData) => ({
      ...prevData,
      appliedSearch: prevData.search,
      currentPage: 1,
    }));
  };

  const onResetButtonClickHandler = () => {
    setListState((prevData) => ({
      ...prevData,
      search: defaultSearch,
      appliedSearch: defaultSearch,
      currentPage: 1,
    }));
  };

  const onSortButtonClickHandler = (field) => {
    setListState((prevData) => ({
      ...prevData,
      sort: {
        field,
        direction:
          prevData.sort.field === field && prevData.sort.direction === "asc"
            ? "desc"
            : "asc",
      },
      currentPage: 1,
    }));
  };

  const onPageSizeChangeHandler = (value) => {
    setListState((prevData) => ({
      ...prevData,
      pageSize: Number(value),
      currentPage: 1,
    }));
  };

  const onPageChangeHandler = (page) => {
    setListState((prevData) => ({ ...prevData, currentPage: page }));
  };

  const filteredData = (participants ?? [])
    .map((row) => ({
      id: row.sbmtId,
      company: row.usrCompanyName ?? "-",
      member: row.usrName ?? "-",
      participated: row.trgtYn === "Y",
      date: row.sbmtDate ?? "-",
    }))
    .filter((match) => {
      const matchParticipation =
        appliedSearch.participation === "전체" ||
        (appliedSearch.participation === "참여" && match.participated) ||
        (appliedSearch.participation === "미참여" && !match.participated);
      const matchCompany =
        appliedSearch.company === "" ||
        match.company.includes(appliedSearch.company);
      const matchMember =
        appliedSearch.member === "" ||
        match.member.includes(appliedSearch.member);
      return matchParticipation && matchCompany && matchMember;
    });

  const sortedData = [...filteredData].sort((a, b) => {
    if (!sort.field) return 0;

    let compare = 0;
    if (sort.field === "company") {
      compare = a.company.localeCompare(b.company, "ko");
    }
    if (sort.field === "member") {
      compare = a.member.localeCompare(b.member, "ko");
    }
    if (sort.field === "participated") {
      compare = b.participated - a.participated;
    }
    if (sort.field === "date") {
      const dateA = a.date === "-" ? "9999" : a.date;
      const dateB = b.date === "-" ? "9999" : b.date;
      compare = dateA.localeCompare(dateB);
    }

    return sort.direction === "asc" ? compare : -compare;
  });

  const totalPages = Math.ceil(sortedData.length / pageSize);
  const pagedData = sortedData.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  );

  if (loading) return <div>불러오는 중...</div>;
  if (error) return <div>에러: {error}</div>;

  return (
    <div className={styles.participantPage}>
      <h2>참여 회원 목록</h2>
      <p>설문명 : {surveyDetail?.svTitle ?? "설문명"}</p>

      <ParticipantHeader
        search={search}
        onSearchChange={onSearchChangeHandler}
        onSearchButtonClick={onSearchButtonClickHandler}
        onResetButtonClick={onResetButtonClickHandler}
      />

      <ParticipantList
        data={pagedData}
        startIndex={(currentPage - 1) * pageSize}
        sort={sort}
        onSortButtonClick={onSortButtonClickHandler}
      />

      <ParticipantPagination
        currentPage={currentPage}
        totalPages={totalPages}
        pageSize={pageSize}
        onPageChange={onPageChangeHandler}
        onPageSizeChange={onPageSizeChangeHandler}
      />
    </div>
  );
};

export default ParticipantMain;
