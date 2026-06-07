import { useState, useEffect, useRef, useCallback } from "react";
import style from "./css/LoginHistory.module.css";
import { fetchWrapper } from "./utils/fetchWrapper";
import { Input } from "../template/Input";
import { GridTable } from "../template/GridTable";
import { usePaginationSearchParams } from "../user-page/hook/usePaginationSearchParams";
import { loginHistoryFetchExcelDownload } from "../../https/loginhistory/loginHistoryFetch";

const LoginHistoryList = () => {
  const {
    currentPage,
    pageSize,
    resetPage,
    handlePageChange,
    handlePageSizeChange,
  } = usePaginationSearchParams();

  const [historyList, setHistoryList] = useState([]);
  const [paginationInfo, setPaginationInfo] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const userTypeRef = useRef();
  const loginResultRef = useRef();
  const keywordRef = useRef();
  const companyNameRef = useRef();
  const loginDateRef = useRef();

  const lastRequestRef = useRef({ page: null, size: null });

  const fetchLoginHistoryData = useCallback(async (page, size) => {
    if (
      lastRequestRef.current.page === page &&
      lastRequestRef.current.size === size
    ) {
      return;
    }
    setIsLoading(true);
    lastRequestRef.current = { page, size };
    try {
      const currentIp = window.location.hostname;

      const userType = userTypeRef.current?.value || "ALL";
      const result = loginResultRef.current?.value || "ALL";
      const keyword = keywordRef.current?.value || "";
      const companyName = companyNameRef.current?.value || "";
      const loginDate = loginDateRef.current?.value || "";

      const queryString = `?currentPage=${page}&pageSize=${size}&userType=${userType}&keyword=${keyword}&result=${result}&companyName=${companyName}&loginDate=${loginDate}`;

      const data = await fetchWrapper.get(
        `http://${currentIp}:8080/api/login-history${queryString}`,
      );

      setHistoryList(data.list || []);
      setPaginationInfo(data.pagination || null);
    } catch (error) {
      alert(error.response.message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchLoginHistoryData(currentPage, pageSize);
  }, [currentPage, pageSize, fetchLoginHistoryData]);

  const handleSearch = () => {
    if (isLoading) return;
    resetPage();
    fetchLoginHistoryData(1, pageSize);
  };

  const mappedHistoryList = historyList.map((log) => ({
    rnum: log.rnum || "-",
    lhUserType: log.lhUserType,
    companyName: log.companyName || "-",
    lhAttemptId: log.lhAttemptId,
    ipIp: log.ipIp,
    lhLoginDate: log.lhLoginDate ? log.lhLoginDate.replace("T", " ") : "-",
    lhLoginResult: (
      <span
        className={
          log.lhLoginResult === "SUCCESS"
            ? style.resultSuccess
            : style.resultFailure
        }
      >
        {log.lhLoginResult}
      </span>
    ),
  }));

  const handleExcelDownload = async () => {
    // 1. 사내 보안 감사 규정에 맞게 다운로드 사유를 prompt 팝업으로 수집
    const reason = prompt("엑셀 다운로드 사유를 입력해주세요. (보안 감사용)");

    // 사유를 입력 안 하거나 취소를 누르면 차단
    if (!reason || reason.trim() === "") {
      alert("사유를 입력하셔야 다운로드가 가능합니다.");
      return;
    }

    try {
      // 2. 현재 화면 검색창(Ref)에 입력되어 있는 최신 값들을 객체(Object)로 포장
      const searchKeyword = {
        userType: userTypeRef.current?.value || "ALL",
        result: loginResultRef.current?.value || "ALL",
        keyword: keywordRef.current?.value || "",
        companyName: companyNameRef.current?.value || "",
        loginDate: loginDateRef.current?.value || "",
      };

      await loginHistoryFetchExcelDownload(searchKeyword, reason);
    } catch (error) {
      alert(error.message || "엑셀 파일 다운로드 중 오류가 발생했습니다.");
    }
  };

  return (
    <div className={style.layout}>
      <h2>로그인 이력 관리</h2>

      <div className={style.searchArea}>
        <div>
          <label htmlFor="userTypeSelect" className={style.filterLabel}>
            시도 유형
          </label>
          <div className={style.inputarea}>
            <select
              id="userTypeSelect"
              ref={userTypeRef}
              className={style.customSelect}
            >
              <option value="ALL">전체 유형</option>
              <option value="USER">일반 유저(USER)</option>
              <option value="ADMIN">관리자(ADMIN)</option>
            </select>
          </div>
        </div>

        <div>
          <Input
            label="시도 아이디"
            id="searchKeyword"
            placeholder="시도 아이디를 입력하세요."
            ref={keywordRef}
            onEnter={handleSearch}
          />
        </div>

        <div>
          <Input
            label="회사명"
            id="companyName"
            placeholder="회사명을 입력하세요."
            ref={companyNameRef}
            onEnter={handleSearch}
          />
        </div>

        <div>
          <Input
            label="로그인 일시"
            id="loginDate"
            type="date"
            ref={loginDateRef}
          />
        </div>

        <div>
          <label htmlFor="loginResultSelect" className={style.filterLabel}>
            결과 필터
          </label>
          <div className={style.inputarea}>
            <select
              id="loginResultSelect"
              ref={loginResultRef}
              className={style.customSelect}
            >
              <option value="ALL">전체 결과</option>
              <option value="SUCCESS">성공(SUCCESS)</option>
              <option value="FAILURE">실패(FAILURE)</option>
            </select>
          </div>
        </div>

        <div className={style.btnContainer}>
          <button
            type="button"
            className={`ok-btn ${style.okBtn}`}
            onClick={handleSearch}
            disabled={isLoading}
          >
            검색
          </button>
        </div>
      </div>

      <div className={style.tableScrollArea}>
        <GridTable
          columns={[
            "순번",
            "시도 유형",
            "회사 명",
            "시도 아이디",
            "접속 IP",
            "로그인 일시",
            "결과",
          ]}
          data={mappedHistoryList}
          paginationInfo={paginationInfo}
          totalCountLabel="로그인 이력"
          onPageChange={handlePageChange}
          onPageSizeChange={handlePageSizeChange}
        />
      </div>

      <div className={style.footer}>
        <div>
          <button
            className={`submit-btn ${style.footerBtn}`}
            onClick={handleExcelDownload}
          >
            Excel 다운로드
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginHistoryList;
