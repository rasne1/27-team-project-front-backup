import { useState, useEffect, useRef, useCallback } from "react";
import { Input } from "../../template/Input.jsx";
import style from "./css/AdminList.module.css";
import { GridTable } from "../../template/GridTable.jsx";
import {
  adminFetchExcelDownload,
  adminSearchFetch,
} from "../../../https/user/adminFetch.js";
import { useNavigate } from "react-router-dom";
import { usePaginationSearchParams } from "../hook/usePaginationSearchParams.js";
import { UserConfirmModal } from "../components/super-user/UserConfirmModal.jsx";

export const AdminList = () => {
  const navigate = useNavigate();
  const {
    currentPage,
    pageSize,
    resetPage,
    handlePageChange,
    handlePageSizeChange,
  } = usePaginationSearchParams();

  const [adminList, setAdminList] = useState([]);
  const [paginationInfo, setPaginationInfo] = useState();
  const [isLoading, setIsLoading] = useState(false);
  const [modalInfo, setModalInfo] = useState(null);
  const [reason, setReason] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const usrIdRef = useRef();
  const usrNameRef = useRef();
  const usrEmailRef = useRef();
  const usrCompanyNameRef = useRef();
  const startDateRef = useRef();
  const endDateRef = useRef();

  const fetchAdminData = useCallback(async (page, size) => {
    const searchRequestBody = {
      currentPage: page,
      pageSize: size,
      usrId: usrIdRef.current?.value || "",
      usrName: usrNameRef.current?.value || "",
      usrEmail: usrEmailRef.current?.value || "",
      usrCompanyName: usrCompanyNameRef.current?.value || "",
      startDate: startDateRef.current?.value || "",
      endDate: endDateRef.current?.value || "",
    };

    setIsLoading(true);

    try {
      const fetchResult = await adminSearchFetch(searchRequestBody);

      if (fetchResult.message) {
        alert(fetchResult.message);
        return;
      }
      setAdminList(fetchResult.result || []);
      setPaginationInfo(fetchResult.pagination || null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAdminData(currentPage, pageSize);
  }, [currentPage, pageSize, fetchAdminData]);

  const handleSearch = () => {
    if (isLoading) {
      return;
    }

    resetPage();
    fetchAdminData(1, pageSize);
  };

  const moveToAdminDetail = (admPkId) => {
    const targetAdmPkId = admPkId?.trim();

    if (!targetAdmPkId) {
      return;
    }

    navigate(`/admin/${targetAdmPkId}`);
  };

  const mappedAdminList = adminList.map((admin) => ({
    rnum: admin.rnum,
    userId: admin.admId,
    name: admin.admName,
    email: admin.admEmail,
    createName: admin.admCreateName || "-",
    modifyName: admin.admModifyName || "-",
    registDate: admin.admRegistDate ? admin.admRegistDate.split(" ")[0] : "-",
    modifyDate: admin.admModifyDate ? admin.admModifyDate.split(" ")[0] : "-",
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
        usrId: usrIdRef.current?.value || "",
        usrName: usrNameRef.current?.value || "",
        usrEmail: usrEmailRef.current?.value || "",
        usrCompanyName: usrCompanyNameRef.current?.value || "",
        startDate: startDateRef.current?.value || "",
        endDate: endDateRef.current?.value || "",
      };
      await adminFetchExcelDownload(appliedSearchKeyword, reason);
    } catch (e) {
      alert("엑셀 다운로드에 실패했습니다.");
    }
    setReason("");
    setErrorMessage("");
    setModalInfo(null);
  };

  return (
    <div className={style.layout}>
      <h2>관리자 조회</h2>
      <div className={style.searchArea}>
        <div>
          <Input
            label="아이디"
            id="adminId"
            placeholder="관리자 아이디를 입력하세요."
            ref={usrIdRef}
            onEnter={handleSearch}
          />
          <Input
            label="이름"
            id="adminName"
            placeholder="관리자 이름을 입력하세요."
            ref={usrNameRef}
            onEnter={handleSearch}
          />
        </div>
        <div>
          <Input
            label="이메일"
            id="adminEmail"
            placeholder="관리자 이메일을 입력하세요."
            ref={usrEmailRef}
            onEnter={handleSearch}
          />
          <Input
            label="등록일 (시작)"
            id="registStartDate"
            type="date"
            ref={startDateRef}
          />
        </div>
        <div>
          <Input
            label="회사명"
            id="companyName"
            placeholder="회사명을 입력하세요."
            ref={usrCompanyNameRef}
            onEnter={handleSearch}
          />
          <Input
            label="등록일 (종료)"
            id="registEndDate"
            type="date"
            ref={endDateRef}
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
            "회원 아이디",
            "회원 명",
            "회원 이메일",
            "등록자",
            "마지막 수정자",
            "등록일",
            "마지막 수정일",
          ]}
          data={mappedAdminList}
          paginationInfo={paginationInfo}
          totalCountLabel="관리자"
          onPageChange={handlePageChange}
          onPageSizeChange={handlePageSizeChange}
          onRowClick={(_, rowIndex) =>
            moveToAdminDetail(adminList[rowIndex]?.admPkId)
          }
        />
      </div>
      <div className={style.footer}>
        <div>
          <button
            type="button"
            className={`submit-btn ${style.footerBtn}`}
            onClick={onDownloadHandler}
            disabled={isLoading}
          >
            Excel 다운로드
          </button>
        </div>
        <div className={style.rightBtnArea}>
          <button className={`cancel-btn ${style.footerBtn}`}>
            비밀번호 초기화
          </button>
          <button className={`cancel-btn ${style.footerBtn}`}>
            사용자 삭제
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
