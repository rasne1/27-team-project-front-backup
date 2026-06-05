import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { userThunks } from "../../../../toolkit/slices/userSlice";
import { useNavigate } from "react-router-dom";
import { usePaginationSearchParams } from "../../hook/usePaginationSearchParams.js";
import {
  userFetchChangePassword,
  userFetchDelete,
  userFetchExcelDownload,
} from "../../../../https/user/userFetch";
import { Input } from "../../../template/Input.jsx";
import { GridTable } from "../../../template/GridTable.jsx";
import style from "../../admin/css/AdminList.module.css";
import modalStyle from "../../css/userPage.module.css";
import { maskName, maskEmail } from "../../../../utils/maskUtils";
import { UserConfirmModal } from "./UserConfirmModal.jsx";

const defaultSearchKeyword = {
  usrId: "",
  usrCompanyName: "",
  usrName: "",
  startDate: "",
  endDate: "",
  usrEmail: "",
  withdrawUserFilter: "EXCLUDE",
};

const UserList = () => {
  const navigate = useNavigate();
  const {
    currentPage,
    pageSize,
    resetPage,
    handlePageChange,
    handlePageSizeChange,
  } = usePaginationSearchParams();
  const storeDispatcher = useDispatch();

  const users = useSelector((store) => store.user.users);
  const pagination = useSelector((store) => store.user.pagination);

  const [appliedSearchKeyword, setAppliedSearchKeyword] =
    useState(defaultSearchKeyword);

  const [selectedUserPkIds, setSelectedUserPkIds] = useState([]);
  const [showPopup, setShowPopup] = useState();
  const [deleteReason, setDeleteReason] = useState("");
  const [passwordChangeReason, setPasswordChangeReason] = useState("");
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
  const withdrawUserFilterRef = useRef();

  const activeUserPkIds = useMemo(
    () =>
      users
        .filter((user) => user.usrStatus?.envId?.trim() === "030100")
        .map((user) => user.usrPkId?.trim())
        .filter(Boolean),
    [users],
  );

  const isAllChecked =
    activeUserPkIds.length > 0 &&
    activeUserPkIds.every((usrPkId) => selectedUserPkIds.includes(usrPkId));

  const createSearchKeyword = useCallback(
    () => ({
      ...defaultSearchKeyword,
      usrId: usrIdRef.current?.value || "",
      usrName: usrNameRef.current?.value || "",
      usrEmail: usrEmailRef.current?.value || "",
      usrCompanyName: usrCompanyNameRef.current?.value || "",
      startDate: startDateRef.current?.value || "",
      endDate: endDateRef.current?.value || "",
      withdrawUserFilter:
        withdrawUserFilterRef.current?.value ||
        defaultSearchKeyword.withdrawUserFilter,
    }),
    [],
  );

  const fetchUserData = useCallback(
    async (searchKeyword, page, size) => {
      await storeDispatcher(
        userThunks.refresh({
          ...searchKeyword,
          currentPage: page,
          pageSize: size,
        }),
      );
    },
    [storeDispatcher],
  );

  useEffect(() => {
    fetchUserData(appliedSearchKeyword, currentPage, pageSize);
  }, [appliedSearchKeyword, currentPage, fetchUserData, pageSize]);

  const handleSearch = () => {
    if (isLoading) {
      return;
    }

    setSelectedUserPkIds([]);
    setAppliedSearchKeyword(createSearchKeyword());
    resetPage();
  };

  const handleUserPageChange = (page) => {
    setSelectedUserPkIds([]);
    handlePageChange(page);
  };

  const handleUserPageSizeChange = (size) => {
    setSelectedUserPkIds([]);
    handlePageSizeChange(size);
  };

  const onChangeAllCheckedHandler = (checked) => {
    if (checked) {
      setSelectedUserPkIds(activeUserPkIds);
      return;
    }

    setSelectedUserPkIds([]);
  };

  const onChangeUserCheckedHandler = (usrPkId) => {
    const checkedUsrPkId = usrPkId?.trim();

    if (!checkedUsrPkId || !activeUserPkIds.includes(checkedUsrPkId)) {
      return;
    }

    setSelectedUserPkIds((prev) =>
      prev.includes(checkedUsrPkId)
        ? prev.filter((selectedUserPkId) => selectedUserPkId !== checkedUsrPkId)
        : [...prev, checkedUsrPkId],
    );
  };

  const closeButtonClickHandler = () => {
    if (isLoading) {
      return;
    }

    setShowPopup();
  };

  const buttonClickHandler = (func) => {
    if (
      (func === "delete" || func === "password") &&
      selectedUserPkIds.length === 0
    ) {
      alert("선택된 사용자가 없습니다.");
      return;
    }

    setShowPopup(func);
  };

  const refreshCurrentPage = async () => {
    await storeDispatcher(
      userThunks.refresh({
        ...appliedSearchKeyword,
        currentPage,
        pageSize,
      }),
    );
  };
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
      await userFetchExcelDownload(appliedSearchKeyword, reason);
      alert("다운로드를 시작했습니다.");
    } catch (e) {
      console.error("다운로드 오류", e);
      alert("엑셀 다운로드에 실패했습니다.");
    }
    setReason("");
    setErrorMessage("");
    setModalInfo(null);
  };

  const deleteButtonClickHandler = async () => {
    const reason = deleteReason.trim();

    if (isLoading) {
      return;
    }

    if (!reason) {
      alert("탈퇴 사유를 입력하세요.");
      return;
    }

    setIsLoading(true);

    try {
      const deleteResults = await Promise.allSettled(
        selectedUserPkIds.map((usrPkId) => userFetchDelete(usrPkId, reason)),
      );

      const hasError = deleteResults.some(
        (result) =>
          result.status === "rejected" ||
          result.value === false ||
          result.value?.result === false ||
          result.value?.errors ||
          result.value?.error,
      );

      await refreshCurrentPage();

      setSelectedUserPkIds([]);
      setDeleteReason("");
      setShowPopup();

      if (hasError) {
        alert("일부 사용자 탈퇴 처리에 실패했습니다.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const passwordChangeButtonClickHandler = async () => {
    const reason = passwordChangeReason.trim();

    if (isLoading) {
      return;
    }

    if (!reason) {
      alert("비밀번호 변경 사유를 입력하세요.");
      return;
    }

    setIsLoading(true);

    try {
      const changeResults = await Promise.allSettled(
        selectedUserPkIds.map((usrPkId) =>
          userFetchChangePassword(usrPkId, reason),
        ),
      );

      const hasError = changeResults.some(
        (result) =>
          result.status === "rejected" ||
          result.value === false ||
          result.value?.result === false ||
          result.value?.errors ||
          result.value?.error,
      );

      await refreshCurrentPage();

      setSelectedUserPkIds([]);
      setPasswordChangeReason("");
      setShowPopup();

      if (hasError) {
        alert("일부 사용자 비밀번호 변경에 실패했습니다.");
        return;
      }

      alert("선택한 사용자들의 임시 비밀번호가 이메일로 전송됐습니다.");
    } finally {
      setIsLoading(false);
    }
  };

  const userTableColumns = [
    "순번",
    "회원 아이디",
    "회사명",
    "회원 명",
    "회원 이메일",
    "등록일",
    "마지막 수정일",
    "마지막 수정자",
  ];

  const moveToUserDetail = (usrPkId) => {
    const targetUsrPkId = usrPkId?.trim();

    if (!targetUsrPkId) {
      return;
    }
    navigate(`/user/${targetUsrPkId}`);
  };

  const mappedUserList = users.map((user, index) => ({
    rnum: user.rnum || pagination.startRow + index + 1,
    userId: user.usrId || "-",
    companyName: user.usrCompanyName || "-",
    name: maskName(user.usrName),
    email: maskEmail(user.usrEmail),
    registDate: user.usrRegistDate ? user.usrRegistDate.split(" ")[0] : "-",
    modifyDate: user.usrModifyDate ? user.usrModifyDate.split(" ")[0] : "-",
    modifyName: maskName(user.usrModifyName || user.usrModifyId) || "-",
  }));

  return (
    <div className={style.layout}>
      <h2>사용자 조회</h2>

      <div className={style.searchArea}>
        <div>
          <Input
            label="아이디"
            id="usrId"
            placeholder="회원 아이디를 입력하세요."
            ref={usrIdRef}
            onEnter={handleSearch}
          />
          <Input
            label="이름"
            id="usrName"
            placeholder="회원 이름을 입력하세요."
            ref={usrNameRef}
            onEnter={handleSearch}
          />
        </div>
        <div>
          <Input
            label="이메일"
            id="usrEmail"
            placeholder="회원 이메일을 입력하세요."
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
          />
          <Input
            label="등록일 (종료)"
            id="registEndDate"
            type="date"
            ref={endDateRef}
          />
        </div>
        <div>
          <Input
            label="탈퇴 사용자"
            id="withdrawUserFilter"
            type="select"
            ref={withdrawUserFilterRef}
            defaultValue={defaultSearchKeyword.withdrawUserFilter}
          >
            <option value="EXCLUDE">탈퇴 사용자 제외</option>
            <option value="ALL">탈퇴 사용자 포함</option>
            <option value="ONLY">탈퇴 사용자만</option>
          </Input>
          <div className={style.searchButtonSpacer} aria-hidden="true" />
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
          columns={userTableColumns}
          data={mappedUserList}
          paginationInfo={pagination}
          totalCountLabel="사용자"
          onPageChange={handleUserPageChange}
          onPageSizeChange={handleUserPageSizeChange}
          onRowClick={(_, rowIndex) =>
            moveToUserDetail(users[rowIndex]?.usrPkId)
          }
          selectable
          isAllChecked={isAllChecked}
          isAllCheckDisabled={activeUserPkIds.length === 0}
          isRowChecked={(_, rowIndex) =>
            selectedUserPkIds.includes(users[rowIndex]?.usrPkId?.trim())
          }
          isRowSelectable={(_, rowIndex) =>
            activeUserPkIds.includes(users[rowIndex]?.usrPkId?.trim())
          }
          onAllCheckedChange={onChangeAllCheckedHandler}
          onRowCheckedChange={(_, __, rowIndex) =>
            onChangeUserCheckedHandler(users[rowIndex]?.usrPkId)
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
          <button
            type="button"
            className={`cancel-btn ${style.footerBtn}`}
            onClick={() => buttonClickHandler("password")}
            disabled={isLoading || selectedUserPkIds.length === 0}
          >
            비밀번호 초기화
          </button>
          <button
            type="button"
            className={`cancel-btn ${style.footerBtn}`}
            onClick={() => buttonClickHandler("delete")}
            disabled={isLoading || selectedUserPkIds.length === 0}
          >
            사용자 탈퇴
          </button>
        </div>
      </div>

      {showPopup === "password" && (
        <div className={modalStyle.modalOverlay}>
          <div className={modalStyle.modalBox}>
            <div>
              <h2>비밀번호 일괄 변경</h2>
            </div>
            <div className={modalStyle.searchArea}>
              <textarea
                value={passwordChangeReason}
                maxLength={100}
                onChange={(event) =>
                  setPasswordChangeReason(event.target.value)
                }
                placeholder="비밀번호 변경 사유를 입력하세요."
                disabled={isLoading}
              />
              <div className={modalStyle.resultCount}>
                변경된 비밀번호와 변경 사유가 회원에게 전송됩니다.
              </div>
            </div>
            <div className={modalStyle.buttonArea}>
              <button
                type="button"
                className="cancel-btn"
                onClick={closeButtonClickHandler}
                disabled={isLoading}
              >
                취소
              </button>
              <button
                type="button"
                className="submit-btn"
                onClick={passwordChangeButtonClickHandler}
                disabled={isLoading}
              >
                변경
              </button>
            </div>
          </div>
        </div>
      )}

      {showPopup === "delete" && (
        <div className={modalStyle.modalOverlay}>
          <div className={modalStyle.modalBox}>
            <div>
              <h2>사용자 계정 탈퇴</h2>
            </div>
            <div className={modalStyle.searchArea}>
              <textarea
                value={deleteReason}
                maxLength={100}
                onChange={(event) => setDeleteReason(event.target.value)}
                placeholder="삭제 사유를 입력하세요."
                disabled={isLoading}
              />

              <div className={modalStyle.resultCount}>
                삭제는 되돌릴 수 없으며 삭제 결과와 삭제 사유가 회원에게
                전송됩니다.
              </div>
            </div>
            <div className={modalStyle.buttonArea}>
              <button
                type="button"
                className="cancel-btn"
                onClick={closeButtonClickHandler}
                disabled={isLoading}
              >
                취소
              </button>
              <button
                type="button"
                className="cancel-btn"
                onClick={deleteButtonClickHandler}
                disabled={isLoading}
              >
                탈퇴
              </button>
            </div>
          </div>
        </div>
      )}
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

export default UserList;
