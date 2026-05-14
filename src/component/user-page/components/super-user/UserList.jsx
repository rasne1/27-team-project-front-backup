import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { userThunks } from "../../../../toolkit/slices/userSlice";
import { useNavigate } from "react-router-dom";
import { userFetchDelete } from "../../../../https/user/userFetch";

const UserList = () => {
  const navigate = useNavigate();
  const [showPopup, setShowPopup] = useState();
  const [searchKeyword, setSearchKeyword] = useState({
    usrId: "",
    usrCompanyName: "",
    usrName: "",
    startDate: "",
    endDate: "",
    usrEmail: "",
  });

  const users = useSelector((store) => store.user.users);
  const storeDispatcher = useDispatch();
  const [selectedUserPkIds, setSelectedUserPkIds] = useState([]);
  const [deleteReason, setDeleteReason] = useState("");
  const disabledUsers = users.filter((user) => user.usrStatus === "INACTIVE");
  const isAllChecked =
    users.length > disabledUsers.length &&
    selectedUserPkIds.length === users.length - disabledUsers.length;

  const onChangeAllCheckedHandler = (event) => {
    if (event.target.checked) {
      setSelectedUserPkIds(
        users
          .filter((user) => !disabledUsers.includes(user))
          .map((user) => user.usrPkId.trim()),
      );
      return;
    }
    setSelectedUserPkIds([]);
  };

  const onChangeUserCheckedHandler = (event, usrPkId) => {
    const checkedUsrPkId = usrPkId.trim();

    if (event.target.checked) {
      setSelectedUserPkIds((prev) => [...prev, checkedUsrPkId]);
      return;
    }

    setSelectedUserPkIds((prev) =>
      prev.filter((selectedUserPkIds) => selectedUserPkIds !== checkedUsrPkId),
    );
  };

  useEffect(() => {
    storeDispatcher(userThunks.refresh());
  }, [storeDispatcher]);

  const onChangeSearchKeywordHandler = (event) => {
    const { name, value } = event.target;
    setSearchKeyword((prevData) => ({ ...prevData, [name]: value }));
  };
  const onSearchSubmitHandler = (event) => {
    event.preventDefault();
    storeDispatcher(userThunks.refresh(searchKeyword));
  };
  const closeButtonClickHandler = () => {
    setShowPopup();
  };

  const buttonClickHandler = (func) => {
    if (func === "delete" && selectedUserPkIds.length === 0) {
      alert("선택된 사용자가 없습니다.");
      return;
    }
    setShowPopup(func);
  };

  const deleteButtonClickHandler = async () => {
    const reason = deleteReason.trim();

    if (!reason) {
      alert("탈퇴 사유를 입력하세요.");
      return;
    }

    const deleteResults = await Promise.all(
      selectedUserPkIds.map((usrPkId) => userFetchDelete(usrPkId, reason)),
    );

    const hasError = deleteResults.some(
      (result) =>
        result === false ||
        result?.result === false ||
        result?.errors ||
        result?.error,
    );

    await storeDispatcher(userThunks.refresh(searchKeyword));
    setSelectedUserPkIds([]);

    if (hasError) {
      alert("일부 사용자 탈퇴 처리에 실패했습니다.");
      return;
    }

    setDeleteReason("");
    setShowPopup();
  };

  return (
    <>
      <form onSubmit={onSearchSubmitHandler}>
        <section>
          <p>{users.length}명의 회원이 검색되었습니다.</p>
          <div className="user-search-section">
            <span>회사 아이디</span>
            <input
              name="usrId"
              value={searchKeyword.usrId}
              onChange={onChangeSearchKeywordHandler}
              placeholder="회사 아이디를 입력하세요."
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
              />
              <span>-</span>
              <input
                name="endDate"
                value={searchKeyword.endDate}
                onChange={onChangeSearchKeywordHandler}
                type="date"
              />
            </span>
            <span>회원 이메일</span>
            <input
              name="usrEmail"
              value={searchKeyword.usrEmail}
              onChange={onChangeSearchKeywordHandler}
              placeholder="이메일을 입력하세요."
            />
          </div>
          <div>
            <button type="submit">검색</button>
          </div>
        </section>
      </form>
      <section>
        <div>
          <div className="user-list-section">
            <select defaultValue={10}>
              <option value="10">10개씩 보기</option>
              <option value="30">30개씩 보기</option>
              <option value="50">50개씩 보기</option>
              <option value="100">100개씩 보기</option>
            </select>
          </div>

          <div>
            <button type="button" disabled>
              이전
            </button>
            <span>1</span>
            <button type="button" disabled>
              다음
            </button>
          </div>

          <table>
            <thead>
              <tr>
                <th>
                  <input
                    type="checkbox"
                    checked={isAllChecked}
                    disabled={users.length === disabledUsers.length}
                    onChange={onChangeAllCheckedHandler}
                  />
                </th>
                <th>순번</th>
                <th>회원 아이디</th>
                <th>회사명</th>
                <th>회원명</th>
                <th>회원 이메일</th>
                <th>등록일</th>
                <th>마지막 수정일</th>
                <th>등록자</th>
                <th>마지막 수정자</th>
                {/* TODO: css에 usrStatus가 ACTIVE가 아니면 빨간줄이 나오도록 추가. 이후 usrStatus 삭제*/}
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
                    key={user.usrPkId.trim()}
                    onClick={navigate.bind(
                      this,
                      `/user/${user.usrPkId.trim()}`,
                    )}>
                    <td onClick={(event) => event.stopPropagation()}>
                      <input
                        type="checkbox"
                        value={user.usrPkId}
                        checked={selectedUserPkIds.includes(
                          user.usrPkId.trim(),
                        )}
                        onChange={(event) =>
                          onChangeUserCheckedHandler(event, user.usrPkId)
                        }
                        disabled={user.usrStatus === "INACTIVE"}
                      />
                    </td>
                    <td>{index + 1}</td>
                    <td>{user.usrId}</td>
                    <td>{user.usrCompanyName}</td>
                    <td>{user.usrName}</td>
                    <td>{user.usrEmail}</td>
                    <td>{user.usrRegistDate}</td>
                    <td>{user.usrModifyDate || "-"}</td>
                    <td>-</td>
                    <td>-</td>
                    {/* TODO: css에 usrStatus가 ACTIVE가 아니면 빨간줄이 나오도록 추가. 이후 usrStatus 삭제*/}
                    <td>{user.usrStatus}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
      <section>
        <button type="button">엑셀 다운로드</button>
        <button
          type="button"
          onClick={buttonClickHandler.bind(this, "password")}>
          비밀번호 초기화
        </button>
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
            <input type="text" placeholder="비밀번호 변경 사유를 입력하세요." />
            <div className="user-caution">
              변경된 비밀번호와 변경 사유가 회원에게 전송됩니다.
            </div>
          </div>
          <div>
            <button type="button" onClick={closeButtonClickHandler}>
              취소
            </button>
            <button type="button">변경</button>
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
            />
            <div className="user-caution">
              삭제는 되돌릴 수 없으며 삭제 결과와 삭제 사유가 회원에게
              전송됩니다.
            </div>
          </div>
          <div>
            <button type="button" onClick={closeButtonClickHandler}>
              취소
            </button>
            <button type="button" onClick={deleteButtonClickHandler}>
              탈퇴
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default UserList;
