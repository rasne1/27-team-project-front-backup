import { useState, useEffect, useRef, useCallback } from "react";
import { Input } from "../../template/Input";
import { GridTable } from "../../template/GridTable";
import style from "../css/HistoryList.module.css";
import { usePaginationSearchParams } from "../../user-page/hook/usePaginationSearchParams";
import { historyFetch } from "../../../https/downloadHistory/downloadHistoryFetch";
import { FaqConfirmModal } from "../../faq/FaqConfirmModal";

export const DownloadHistory = () => {
  const {
    currentPage,
    pageSize,
    resetPage,
    handlePageChange,
    handlePageSizeChange,
  } = usePaginationSearchParams();

  const [historyList, setHistoryList] = useState([]);
  const [paginationInfo, setPaginationInfo] = useState();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const admIdRef = useRef();
  const dhTypeRef = useRef();
  const dhReasonRef = useRef();
  const startDateRef = useRef();
  const endDateRef = useRef();

  const fetchHistoryData = useCallback(async (page, size) => {
    const searchRequestBody = {
      currentPage: page,
      pageSize: size,

      admId: admIdRef.current?.value || "",
      dhType: dhTypeRef.current?.value || "",
      dhReason: dhReasonRef.current?.value || "",
      startDate: startDateRef.current?.value || "",
      endDate: endDateRef.current?.value || "",
    };

    setIsLoading(true);

    try {
      const fetchResult = await historyFetch(searchRequestBody);

      setHistoryList(fetchResult.body.history || []);
      setPaginationInfo(fetchResult.body.pagination || null);

      if (fetchResult.errors) {
        setError(fetchResult.errors);
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchHistoryData(currentPage, pageSize);
  }, [currentPage, pageSize, fetchHistoryData]);

  const handleSearch = () => {
    if (isLoading) {
      return;
    }

    resetPage();
    fetchHistoryData(1, pageSize);
  };

  const mappedHistoryList = historyList.map((history, idx) => ({
    rnum: paginationInfo?.startRow + idx + 1,

    admId: history.admId,
    dhType: history.dhType,
    dhReason: (
      <span
        title={history.dhReason?.length > 20 ? history.dhReason : undefined}
      >
        {history.dhReason}
      </span>
    ),
    dhDownloadDate: history.dhDownloadDate,
  }));

  return (
    <div className={style.layout}>
      {error && (
        <FaqConfirmModal
          title="오류"
          content={error}
          type="error"
          onOkHandler={() => setError(null)}
          onCancelHandler={() => setError(null)}
        />
      )}
      <h2>다운로드 이력 조회</h2>

      <div className={style.searchArea}>
        <div>
          <Input
            label="관리자 아이디"
            id="admId"
            placeholder="관리자 아이디"
            ref={admIdRef}
            onEnter={handleSearch}
          />
          <Input
            label="시작일"
            id="startDate"
            type="date"
            ref={startDateRef}
            onEnter={handleSearch}
          />
        </div>

        <div>
          <Input
            label="다운로드 종류"
            id="dhType"
            type="select"
            ref={dhTypeRef}
          >
            <option value="">전체</option>
            <option value="일반사용자">회원 목록</option>
            <option value="관리자">관리자 목록</option>
            <option value="로그인이력">로그인이력 목록</option>
          </Input>

          <Input
            label="종료일"
            id="endDate"
            type="date"
            ref={endDateRef}
            onEnter={handleSearch}
          />
        </div>

        <button
          type="button"
          className={`ok-btn ${style.okBtn}`}
          onClick={handleSearch}
          disabled={isLoading}
        >
          검색
        </button>
      </div>

      <div className={style.tableScrollArea}>
        <GridTable
          columns={[
            "순번",
            "관리자 아이디",
            "다운로드 종류",
            "다운로드 사유",
            "다운로드 일시",
          ]}
          data={mappedHistoryList}
          paginationInfo={paginationInfo}
          totalCountLabel="다운로드 이력"
          totalCountUnit="건"
          onPageChange={handlePageChange}
          onPageSizeChange={handlePageSizeChange}
        />
      </div>
    </div>
  );
};
