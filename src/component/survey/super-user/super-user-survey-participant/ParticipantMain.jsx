import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import "./Participant.css";
import ParticipantPagination from "./ParticipantPagination.jsx";

import ParticipantHeader from "./ParticipantHeader.jsx";
import ParticipantList from "./ParticipantList.jsx";
import { surveyThunks } from "../../../../toolkit/slices/surveySlice.js";

const defaultSearch = {
  participation: "전체",
  company: "",
  member: "",
};

const ParticipantMain = () => {
  const dispatch = useDispatch();
  const { participants, loading, error } = useSelector((state) => state.survey);

  const [{ search, appliedSearch, pageSize, currentPage }, setListState] =
    useState({
      search: defaultSearch,
      appliedSearch: defaultSearch,
      pageSize: 10,
      currentPage: 1,
    });

  useEffect(() => {
    dispatch(surveyThunks.getParticipantList());
  }, []);

  const onSearchChangeHandler = (field, value) => {
    setListState((prevData) => ({
      ...prevData,
      search: { ...prevData.search, [field]: value },
      // currentPage: 1,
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

  const filteredData = participants
    .map((row) => ({
      id: row.trgtId,
      company: row.usrCompanyName,
      member: row.usrName,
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

  const totalPages = Math.ceil(filteredData.length / pageSize);
  const pagedData = filteredData.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  );

  if (loading) return <div>불러오는 중...</div>;
  if (error) return <div>에러: {error}</div>;

  return (
    <div className="participant-page">
      <h2>참여 회원 목록</h2>
      <p>설문명 : 2026년 하반기 교육 수요 조사</p>

      <ParticipantHeader
        search={search}
        onSearchChange={onSearchChangeHandler}
        onSearchButtonClick={onSearchButtonClickHandler}
        onResetButtonClick={onResetButtonClickHandler}
      />

      <ParticipantList
        data={pagedData}
        startIndex={(currentPage - 1) * pageSize}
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
