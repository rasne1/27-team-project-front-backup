import { useState, useEffect, useRef, useCallback } from "react";
import style from "./css/LoginHistory.module.css";
import { fetchWrapper } from "./utils/fetchWrapper";
import { Input } from "../template/Input";
import { GridTable } from "../template/GridTable";
import { usePaginationSearchParams } from "../user-page/hook/usePaginationSearchParams";
import { loginHistoryFetchExcelDownload } from "../../https/loginhistory/loginHistoryFetch";
import { UserConfirmModal } from "../user-page/components/super-user/UserConfirmModal";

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
  const [modalInfo, setModalInfo] = useState(null);
  const [reason, setReason] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const userTypeRef = useRef();
  const loginResultRef = useRef();
  const keywordRef = useRef();
  const companyNameRef = useRef();
  const loginDateRef = useRef();

  const lastRequestRef = useRef({ page: null, size: null });

  const fetchLoginHistoryData = useCallback(
    async (page, size, forceFetch = false) => {
      if (!forceFetch) {
        if (
          lastRequestRef.current.page === page &&
          lastRequestRef.current.size === size
        ) {
          return;
        }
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
    },
    [],
  );

  useEffect(() => {
    fetchLoginHistoryData(currentPage, pageSize);
  }, [currentPage, pageSize, fetchLoginHistoryData]);

  const handleSearch = () => {
    if (isLoading) return;
    resetPage();
    fetchLoginHistoryData(1, pageSize, true);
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

  const onDownloadHandler = async () => {
    setModalInfo({ title: "사유" });
  };

  const onCancelHandler = async () => {
    setReason("");
    setErrorMessage("");
    setModalInfo(null);
  };

  const excelDownloadButtonClickHandler = async () => {
    if (!reason?.trim()) {
      setErrorMessage("다운로드 사유를 입력해주세요.");
      return;
    }

    try {
      const appliedSearchKeyword = {
        userType: userTypeRef.current?.value || "ALL",
        result: loginResultRef.current?.value || "ALL",
        keyword: keywordRef.current?.value || "",
        companyName: companyNameRef.current?.value || "",
        loginDate: loginDateRef.current?.value || "",
      };

      await loginHistoryFetchExcelDownload(appliedSearchKeyword, reason);
    } catch (e) {
      alert("엑셀 다운로드에 실패했습니다.");
    }

    setReason("");
    setErrorMessage("");
    setModalInfo(null);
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
            autocomplete="off"
          />
        </div>

        <div>
          <Input
            label="회사명"
            id="companyName"
            placeholder="회사명을 입력하세요."
            ref={companyNameRef}
            onEnter={handleSearch}
            autocomplete="off"
          />
        </div>

        <div>
          <Input
            label="로그인 일시"
            id="loginDate"
            type="date"
            ref={loginDateRef}
            autocomplete="off"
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
            type="button"
            className={`submit-btn ${style.footerBtn}`}
            onClick={onDownloadHandler}
          >
            Excel 다운로드
          </button>
        </div>
      </div>
      {modalInfo && (
        <UserConfirmModal
          onOkHandler={() => excelDownloadButtonClickHandler()}
          onCancelHandler={() => onCancelHandler()}
          reason={reason}
          setReason={setReason}
          errorMessage={errorMessage}
        />
      )}
    </div>
  );
};

export default LoginHistoryList;
