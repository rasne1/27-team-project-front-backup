import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { userThunks } from "../../../../toolkit/slices/userSlice";
import { useNavigate } from "react-router-dom";
import {
  userFetchChangePassword,
  userFetchDelete,
  userFetchExcelDownload,
} from "../../../../https/user/userFetch";
import styles from "../../css/userPage.module.css";
const today = new Date().toISOString().slice(0, 10);
const limitDateSet = new Date();
limitDateSet.setDate(limitDateSet.getDate() - 30);
// const limitDate = limitDateSet.toISOString().slice(0, 10);

const defaultSearchKeyword = {
  usrId: "",
  usrCompanyName: "",
  usrName: "",
  startDate: "",
  endDate: today,
  usrEmail: "",
  adminAccountFilter: "EXCLUDE",
  withdrawUserFilter: "EXCLUDE",
};

const UserList = () => {
  const navigate = useNavigate();
  const [showPopup, setShowPopup] = useState();
  const [searchKeyword, setSearchKeyword] = useState(defaultSearchKeyword);
  const [appliedSearchKeyword, setAppliedSearchKeyword] =
    useState(defaultSearchKeyword);

  const users = useSelector((store) => store.user.users);
  const pagination = useSelector((store) => store.user.pagination);

  const storeDispatcher = useDispatch();
  const [selectedUserPkIds, setSelectedUserPkIds] = useState([]);
  const [deleteReason, setDeleteReason] = useState("");
  const [passwordChangeReason, setPasswordChangeReason] = useState("");
  const [isLoading, setIsLoading] = useState();
  const activeUsers = users.filter(
    (user) => user.usrStatus?.envId?.trim() === "030100",
  );
  const isAllChecked =
    activeUsers.length > 0 && selectedUserPkIds.length === activeUsers.length;

  const onChangeAllCheckedHandler = (checked) => {
    if (checked) {
      setSelectedUserPkIds(activeUsers.map((user) => user.usrPkId.trim()));
      return;
    }
    setSelectedUserPkIds([]);
  };

  const onChangeUserCheckedHandler = (usrPkId) => {
    const checkedUsrPkId = usrPkId.trim();

    setSelectedUserPkIds((prev) =>
      prev.includes(checkedUsrPkId)
        ? prev.filter((selectedUserPkId) => selectedUserPkId !== checkedUsrPkId)
        : [...prev, checkedUsrPkId],
    );
  };

  useEffect(() => {
    storeDispatcher(
      userThunks.refresh({
        ...defaultSearchKeyword,
        currentPage: 1,
        pageSize: pagination.pageSize,
      }),
    );
  }, [storeDispatcher]);

  const onChangeSearchKeywordHandler = (event) => {
    const { name, value } = event.target;
    setSearchKeyword((prevData) => ({ ...prevData, [name]: value }));
  };

  const onSearchSubmitHandler = (event) => {
    event.preventDefault();
    setAppliedSearchKeyword(searchKeyword);
    setSelectedUserPkIds([]);
    storeDispatcher(
      userThunks.refresh({
        ...searchKeyword,
        currentPage: 1,
        pageSize: pagination.pageSize,
      }),
    );
    setSelectedUserPkIds([]);
  };

  const onPageSizeChangeHandler = (event) => {
    setSelectedUserPkIds([]);
    storeDispatcher(
      userThunks.refresh({
        ...appliedSearchKeyword,
        currentPage: 1,
        pageSize: Number(event.target.value),
      }),
    );
  };

  const onPageChangeHandler = (currentPage) => {
    setSelectedUserPkIds([]);
    storeDispatcher(
      userThunks.refresh({
        ...appliedSearchKeyword,
        currentPage,
        pageSize: pagination.pageSize,
      }),
    );
  };

  const pages =
    pagination.totalPages > 0
      ? Array.from(
          {
            length: pagination.endPage - pagination.startPage + 1,
          },
          (_, index) => pagination.startPage + index,
        )
      : [];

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

  const excelDownloadButtonClickHandler = async () => {
    if (isLoading) {
      return;
    }

    setIsLoading(true);

    try {
      const downloadResult = await userFetchExcelDownload(appliedSearchKeyword);

      if (downloadResult.errors) {
        alert(downloadResult.errors);
        return;
      }

      alert("엑셀 파일이 생성되었습니다.");
    } finally {
      setIsLoading(false);
    }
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

      await storeDispatcher(
        userThunks.refresh({
          ...appliedSearchKeyword,
          currentPage: pagination.currentPage,
          pageSize: pagination.pageSize,
        }),
      );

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

      await storeDispatcher(
        userThunks.refresh({
          ...appliedSearchKeyword,
          currentPage: pagination.currentPage,
          pageSize: pagination.pageSize,
        }),
      );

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

  const maskName = (name) => {
    if (!name) {
      return "-";
    }
    if (name.length === 2) {
      return name[0] + "*";
    } else if (name.length > 2) {
      return name[0] + "*".repeat(name.length - 2) + name[name.length - 1];
    }
    return name;
  };

  const maskEmail = (email) => {
    if (!email) {
      return "-";
    }
    return email.replace(
      /(...)(.*)(@.*)/,
      "$1" + "*".repeat(email.split("@")[0].length - 2) + "$3",
    );
  };

  return (
    <div className={styles.wrapper}>
      <form onSubmit={onSearchSubmitHandler}>
        <section className={`${styles.searchPanel} ${styles.filterPanel}`}>
          <p className={styles.resultCount}>
            {pagination.totalCount}명의 회원이 검색되었습니다.
          </p>
          <div className={styles.filterGrid}>
            <label className={styles.filterField} htmlFor="usrId">
              <span>아이디</span>
              <input
                id="usrId"
                name="usrId"
                value={searchKeyword.usrId}
                onChange={onChangeSearchKeywordHandler}
                placeholder="아이디를 입력하세요."
              />
            </label>
            <label className={styles.filterField} htmlFor="usrCompanyName">
              <span>회사명</span>
              <input
                id="usrCompanyName"
                name="usrCompanyName"
                value={searchKeyword.usrCompanyName}
                onChange={onChangeSearchKeywordHandler}
                placeholder="회사명을 입력하세요."
              />
            </label>
            <label className={styles.filterField} htmlFor="usrName">
              <span>회원명</span>
              <input
                id="usrName"
                name="usrName"
                value={searchKeyword.usrName}
                onChange={onChangeSearchKeywordHandler}
                placeholder="회원명을 입력하세요."
              />
            </label>
            <label className={styles.filterField} htmlFor="adminAccountFilter">
              <span>관리자 계정</span>
              <select
                id="adminAccountFilter"
                name="adminAccountFilter"
                value={searchKeyword.adminAccountFilter}
                onChange={onChangeSearchKeywordHandler}>
                <option value="EXCLUDE">관리자 계정 제외</option>
                <option value="INCLUDE">관리자 계정 포함</option>
                <option value="ONLY">관리자 계정만</option>
              </select>
            </label>
            <div className={`${styles.filterField} ${styles.dateFilterField}`}>
              <span>등록 기간</span>
              <div className={styles.dateRange}>
                <input
                  id="startDate"
                  name="startDate"
                  value={searchKeyword.startDate}
                  onChange={onChangeSearchKeywordHandler}
                  type="date"
                  // min={limitDate}
                  max={today}
                />
                <span className={styles.dateSeparator}>-</span>
                <input
                  id="endDate"
                  name="endDate"
                  value={searchKeyword.endDate}
                  onChange={onChangeSearchKeywordHandler}
                  type="date"
                  max={today}
                />
              </div>
            </div>
            <label className={styles.filterField} htmlFor="usrEmail">
              <span>이메일</span>
              <input
                id="usrEmail"
                name="usrEmail"
                value={searchKeyword.usrEmail}
                onChange={onChangeSearchKeywordHandler}
                placeholder="이메일을 입력하세요."
              />
            </label>
            <label className={styles.filterField} htmlFor="withdrawUserFilter">
              <span>탈퇴 사용자</span>
              <select
                id="withdrawUserFilter"
                name="withdrawUserFilter"
                value={searchKeyword.withdrawUserFilter}
                onChange={onChangeSearchKeywordHandler}>
                <option value="EXCLUDE">탈퇴 사용자 제외</option>
                <option value="INCLUDE">탈퇴 사용자 포함</option>
                <option value="ONLY">탈퇴자만</option>
              </select>
            </label>
          </div>
          <div className={styles.filterActions}>
            <button type="submit" className={styles.primaryButton}>
              검색
            </button>
          </div>
        </section>
      </form>
      <section className={styles.tableSection}>
        <div className={styles.tableArea}>
          <div className={styles.toolbar}>
            <select
              value={pagination.pageSize}
              onChange={onPageSizeChangeHandler}>
              <option value="10">10개씩 보기</option>
              <option value="30">30개씩 보기</option>
              <option value="50">50개씩 보기</option>
              <option value="100">100개씩 보기</option>
            </select>
          </div>

          <div className={styles.pagination}>
            <button
              type="button"
              disabled={!pagination.hasPrevPage}
              onClick={() => {
                onPageChangeHandler(1);
              }}>
              처음
            </button>
            <button
              type="button"
              disabled={!pagination.hasPrevPage}
              onClick={() => {
                onPageChangeHandler(pagination.currentPage - 10);
              }}>
              이전
            </button>
            {pages.map((page) => {
              return (
                <button
                  type="button"
                  key={page}
                  disabled={page === pagination.currentPage}
                  onClick={() => {
                    onPageChangeHandler(page);
                  }}>
                  {page}
                </button>
              );
            })}
            <button
              type="button"
              disabled={!pagination.hasNextPage}
              onClick={() => {
                onPageChangeHandler(pagination.currentPage + 10);
              }}>
              다음
            </button>
            <button
              type="button"
              disabled={!pagination.hasNextPage}
              onClick={() => {
                onPageChangeHandler(pagination.totalPages);
              }}>
              맨 끝
            </button>
          </div>

          <div className={styles.tableScroll}>
            <table>
              <colgroup>
                <col className={styles.checkboxColumn} />
                <col />
                <col />
                <col />
                <col />
                <col />
                <col className={styles.dateColumn} />
                <col className={styles.dateColumn} />
                <col className={styles.nameColumn} />
                <col className={styles.nameColumn} />
              </colgroup>
              <thead>
                <tr>
                  <th
                    onClick={() => {
                      if (activeUsers.length === 0) {
                        return;
                      }
                      onChangeAllCheckedHandler(!isAllChecked);
                    }}>
                    <input
                      type="checkbox"
                      checked={isAllChecked}
                      disabled={activeUsers.length === 0}
                      onClick={(event) => event.stopPropagation()}
                      onChange={(event) =>
                        onChangeAllCheckedHandler(event.target.checked)
                      }
                    />
                  </th>
                  <th>순번</th>
                  <th>아이디</th>
                  <th>회사명</th>
                  <th>회원명</th>
                  <th>이메일</th>
                  <th>등록일</th>
                  <th>마지막 수정일</th>
                  <th>등록자</th>
                  <th>마지막 수정자</th>
                </tr>
              </thead>
              <tbody>
                {users.length === 0 ? (
                  <tr>
                    <td colSpan={10}>등록된 사용자가 없습니다.</td>
                  </tr>
                ) : (
                  users.map((user, index) => (
                    <tr
                      key={user.usrPkId}
                      className={
                        user.usrStatus?.envId?.trim() === "030200"
                          ? styles.inactive
                          : ""
                      }
                      onClick={() => {
                        const accountPath =
                          user.accountType === "ADMIN"
                            ? `/admin/${user.usrPkId.trim()}`
                            : `/user/${user.usrPkId.trim()}`;

                        navigate(accountPath);
                      }}>
                      <td
                        onClick={(event) => {
                          event.stopPropagation();
                          if (
                            user.accountType === "ADMIN" ||
                            user.usrStatus?.envId?.trim() !== "030100"
                          ) {
                            return;
                          }
                          onChangeUserCheckedHandler(user.usrPkId);
                        }}>
                        <input
                          type="checkbox"
                          value={user.usrPkId}
                          checked={selectedUserPkIds.includes(
                            user.usrPkId.trim(),
                          )}
                          onClick={(event) => event.stopPropagation()}
                          onChange={() =>
                            onChangeUserCheckedHandler(user.usrPkId)
                          }
                          disabled={
                            user.accountType === "ADMIN" ||
                            user.usrStatus?.envId?.trim() !== "030100"
                          }
                        />
                      </td>
                      <td>{pagination.startRow + index + 1}</td>
                      <td>{user.usrId}</td>
                      <td>{user.usrCompanyName}</td>
                      <td>{maskName(user.usrName)}</td>
                      <td>{maskEmail(user.usrEmail)}</td>
                      <td>{user.usrRegistDate}</td>
                      <td>{user.usrModifyDate || "-"}</td>
                      <td>
                        {maskName(user.usrCreateName || user.usrCreateId)}
                      </td>
                      <td>
                        {maskName(user.usrModifyName || user.usrModifyId) ||
                          "-"}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <section className={styles.buttonArea}>
        <button
          type="button"
          className={styles.outlineButton}
          onClick={excelDownloadButtonClickHandler}
          disabled={isLoading}>
          엑셀 다운로드
        </button>
        <button
          type="button"
          className={styles.primaryButton}
          onClick={buttonClickHandler.bind(this, "password")}>
          비밀번호 초기화
        </button>
        {/* TODO: [31-1]관리자에게 비밀번호 변경을 당한 사용자는 직후 로그인 때 비밀번호 재설정 필수 */}
        <button
          type="button"
          className={styles.dangerButton}
          onClick={buttonClickHandler.bind(this, "delete")}>
          일괄 탈퇴
        </button>
      </section>

      {showPopup === "password" && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalBox}>
            <div>
              <h2>비밀번호 일괄 변경</h2>
            </div>
            <div className={styles.searchArea}>
              <textarea
                value={passwordChangeReason}
                maxLength={100}
                onChange={(event) =>
                  setPasswordChangeReason(event.target.value)
                }
                placeholder="비밀번호 변경 사유를 입력하세요."
                disabled={isLoading}
              />
              <div className={styles.resultCount}>
                변경된 비밀번호와 변경 사유가 회원에게 전송됩니다.
              </div>
            </div>
            <div className={styles.buttonArea}>
              <button
                type="button"
                className={styles.outlineButton}
                onClick={closeButtonClickHandler}
                disabled={isLoading}>
                취소
              </button>
              <button
                type="button"
                className={styles.primaryButton}
                onClick={passwordChangeButtonClickHandler}
                disabled={isLoading}>
                변경
              </button>
            </div>
          </div>
        </div>
      )}

      {showPopup === "delete" && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalBox}>
            <div>
              <h2>사용자 계정 탈퇴</h2>
            </div>
            <div className={styles.searchArea}>
              <textarea
                value={deleteReason}
                maxLength={100}
                onChange={(event) => setDeleteReason(event.target.value)}
                placeholder="삭제 사유를 입력하세요."
                disabled={isLoading}
              />

              <div className={styles.resultCount}>
                삭제는 되돌릴 수 없으며 삭제 결과와 삭제 사유가 회원에게
                전송됩니다.
              </div>
            </div>
            <div className={styles.buttonArea}>
              <button
                type="button"
                className={styles.outlineButton}
                onClick={closeButtonClickHandler}
                disabled={isLoading}>
                취소
              </button>
              <button
                type="button"
                className={styles.dangerButton}
                onClick={deleteButtonClickHandler}
                disabled={isLoading}>
                탈퇴
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserList;
