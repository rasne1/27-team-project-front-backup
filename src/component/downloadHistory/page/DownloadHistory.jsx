import { useState, useEffect, useRef, useCallback } from "react";
import { Input } from "../../template/Input";
import { GridTable } from "../../template/GridTable";
import style from "../css/HistoryList.module.css";
import { usePaginationSearchParams } from "../../user-page/hook/usePaginationSearchParams";
import { historyFetch } from "../../../https/downloadHistory/downloadHistoryFetch";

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

  const admIdRef = useRef();
  const dhTypeRef = useRef();
  const dhReasonRef = useRef();

  const fetchHistoryData = useCallback(async (page, size) => {
    const searchRequestBody = {
      currentPage: page,
      pageSize: size,

      admId: admIdRef.current?.value || "",
      dhType: dhTypeRef.current?.value || "",
      dhReason: dhReasonRef.current?.value || "",
    };

    setIsLoading(true);

    try {
      const fetchResult = await historyFetch(searchRequestBody);

      setHistoryList(fetchResult.body.history || []);
      setPaginationInfo(fetchResult.body.pagination || null);

      if (fetchResult.errors) {
        alert(fetchResult.errors);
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
    dhReason: history.dhReason,
    dhDownloadDate: history.dhDownloadDateStr,
  }));

  return (
    <div className={style.layout}>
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
            label="다운로드 종류"
            id="dhType"
            placeholder="일반사용자/관리자"
            ref={dhTypeRef}
            onEnter={handleSearch}
          />
        </div>

        <div>
          <Input
            label="다운로드 사유"
            id="dhReason"
            placeholder="다운로드 사유"
            ref={dhReasonRef}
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
          onPageChange={handlePageChange}
          onPageSizeChange={handlePageSizeChange}
        />
      </div>
    </div>
  );
};
