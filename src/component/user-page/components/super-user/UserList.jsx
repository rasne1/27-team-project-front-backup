import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { userThunks } from "../../../../toolkit/slices/userSlice";
import { useNavigate } from "react-router-dom";
import {
  userFetchChangePassword,
  userFetchDelete,
  userFetchExcelDownload,
} from "../../../../https/user/userFetch";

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
    const downloadResult = await userFetchExcelDownload(appliedSearchKeyword);

    if (downloadResult.errors) {
      alert(downloadResult.errors);
      return;
    }
    alert("엑셀 파일이 생성되었습니다.");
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
    <>
      <form onSubmit={onSearchSubmitHandler}>
        <section>
          <p>{pagination.totalCount}명의 회원이 검색되었습니다.</p>
          <div className="user-search-section">
            <span>아이디</span>
            <input
              name="usrId"
              value={searchKeyword.usrId}
              onChange={onChangeSearchKeywordHandler}
              placeholder="아이디를 입력하세요."
            />
            <span>회사명</span>
            <input
              name="usrCompanyName"
              value={searchKeyword.usrCompanyName}
              onChange={onChangeSearchKeywordHandler}
              placeholder="회사명을 입력하세요."
            />
            <span>회원명</span>
            <input
              name="usrName"
              value={searchKeyword.usrName}
              onChange={onChangeSearchKeywordHandler}
              placeholder="회원명을 입력하세요."
            />
          </div>
          <div>
            <span>등록 기간</span>
            <span>
              <input
                name="startDate"
                value={searchKeyword.startDate}
                onChange={onChangeSearchKeywordHandler}
                type="date"
                // min={limitDate}
                max={today}
              />
              <span>-</span>
              <input
                name="endDate"
                value={searchKeyword.endDate}
                onChange={onChangeSearchKeywordHandler}
                type="date"
                max={today}
              />
            </span>
            <span>이메일</span>
            <input
              name="usrEmail"
              value={searchKeyword.usrEmail}
              onChange={onChangeSearchKeywordHandler}
              placeholder="이메일을 입력하세요."
            />
            <span>탈퇴 사용자</span>
            <select
              name="withdrawUserFilter"
              value={searchKeyword.withdrawUserFilter}
              onChange={onChangeSearchKeywordHandler}>
              <option value="EXCLUDE">탈퇴 사용자 제외</option>
              <option value="INCLUDE">탈퇴 사용자 포함</option>
              <option value="ONLY">탈퇴자만</option>
            </select>
          </div>
          <div>
            <button type="submit">검색</button>
          </div>
        </section>
      </form>
      <section>
        <div>
          <div className="user-list-section">
            <select
              value={pagination.pageSize}
              onChange={onPageSizeChangeHandler}>
              <option value="10">10개씩 보기</option>
              <option value="30">30개씩 보기</option>
              <option value="50">50개씩 보기</option>
              <option value="100">100개씩 보기</option>
            </select>
          </div>

          <div>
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

          <table>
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
                <th>계정 상태</th>
              </tr>
            </thead>
            <tbody>
              {users.length === 0 ? (
                <tr>
                  <td colSpan={11}>등록된 사용자가 없습니다.</td>
                </tr>
              ) : (
                users.map((user, index) => (
                  <tr
                    key={user.usrPkId}
                    className={
                      user.usrStatus?.envId?.trim() === "030200"
                        ? "INACTIVE"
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
                          user.accuontType === "ADMIN" ||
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
                    <td>등록자</td>
                    <td>{user.usrModifyId || "-"}</td>
                    {/* TODO: [28-2]css에 usrStatus가 ACTIVE가 아니면 빨간줄이 나오도록 추가. 이후 usrStatus 삭제*/}
                    <td>{user.usrStatus?.envName || "-"}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
      <section>
        <button type="button" onClick={excelDownloadButtonClickHandler}>
          엑셀 다운로드
        </button>
        <button
          type="button"
          onClick={buttonClickHandler.bind(this, "password")}>
          비밀번호 초기화
        </button>
        {/* TODO: [31-1]관리자에게 비밀번호 변경을 당한 사용자는 직후 로그인 때 비밀번호 재설정 필수 */}
        <button type="button" onClick={buttonClickHandler.bind(this, "delete")}>
          일괄 탈퇴
        </button>
      </section>

      {showPopup === "password" && (
        <div>
          <div>
            <h2>비밀번호 일괄 변경</h2>
          </div>
          <div>
            <input
              type="text"
              value={passwordChangeReason}
              maxLength={100}
              onChange={(event) => setPasswordChangeReason(event.target.value)}
              placeholder="비밀번호 변경 사유를 입력하세요."
              disabled={isLoading}
            />
            <div className="user-caution">
              변경된 비밀번호와 변경 사유가 회원에게 전송됩니다.
            </div>
          </div>
          <div>
            <button
              type="button"
              onClick={closeButtonClickHandler}
              disabled={isLoading}>
              취소
            </button>
            <button
              type="button"
              onClick={passwordChangeButtonClickHandler}
              disabled={isLoading}>
              변경
            </button>
          </div>
        </div>
      )}

      {showPopup === "delete" && (
        <div>
          <div>
            <h2>사용자 계정 탈퇴</h2>
          </div>
          <div>
            <textarea
              value={deleteReason}
              maxLength={100}
              onChange={(event) => setDeleteReason(event.target.value)}
              placeholder="삭제 사유를 입력하세요."
              disabled={isLoading}
            />

            <div className="user-caution">
              삭제는 되돌릴 수 없으며 삭제 결과와 삭제 사유가 회원에게
              전송됩니다.
            </div>
          </div>
          <div>
            <button
              type="button"
              onClick={closeButtonClickHandler}
              disabled={isLoading}>
              취소
            </button>
            <button
              type="button"
              onClick={deleteButtonClickHandler}
              disabled={isLoading}>
              탈퇴
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default UserList;
