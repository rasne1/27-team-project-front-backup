import { useEffect, useState } from "react";
import {
  userFetchChangePassword,
  userFetchDelete,
  userFetchInfo,
} from "../../../../https/user/userFetch";
import { useParams } from "react-router-dom";

const UserInfo = () => {
  const { userPkId } = useParams();
  const [showPopup, setShowPopup] = useState();
  const [userInfo, setUserInfo] = useState();
  const [deleteReason, setDeleteReason] = useState("");
  const [passwordChangeReason, setPasswordChangeReason] = useState("");
  const [isLoading, setIsLoading] = useState();

  useEffect(() => {
    const loadUserInfo = async () => {
      const userResult = await userFetchInfo(userPkId);
      if (!userResult.errors) {
        setUserInfo(userResult.body);
      } else {
        alert(userResult.errors);
      }
    };
    loadUserInfo();
  }, [userPkId]);
  if (!userInfo) {
    return <div>불러오는 중...</div>;
  }

  // TODO: 슈퍼 관리자(RL-20260513-000001)는 일반 관리자(RL-20260513-000002) 계정을 지울 수 있지만 반대는 불가

  const passwordChangeHistory = userInfo.passwordChangeHistory || [];
  const usrStatus = userInfo.usrStatus?.envId?.trim();
  const isDeletedUser = usrStatus === "030200";

  const deleteButtonClickHandler = async () => {
    const reason = deleteReason.trim();

    if (isLoading) {
      return;
    }

    if (!reason) {
      alert("삭제 사유를 입력하세요.");
      return;
    }

    setIsLoading(true);

    try {
      const deleteResult = await userFetchDelete(userPkId, reason);
      if (deleteResult.errors) {
        alert(deleteResult.errors);
        return;
      }

      const userResult = await userFetchInfo(userPkId);
      setUserInfo(userResult.body);
      setDeleteReason("");
      setShowPopup();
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
      const changeResult = await userFetchChangePassword(userPkId, reason);
      if (changeResult.errors || changeResult.error) {
        alert(changeResult.errors || changeResult.error);
        return;
      }

      const userResult = await userFetchInfo(userPkId);
      setUserInfo(userResult.body);
      setPasswordChangeReason("");
      setShowPopup();
      alert("임시 비밀번호가 회원 이메일로 전송되었습니다.");
    } finally {
      setIsLoading(false);
    }
  };

  const closeButtonClickHandler = () => {
    if (isLoading) {
      return;
    }
    setShowPopup();
  };

  const buttonClickHandler = (func) => {
    setShowPopup(func);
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
      <section>
        <div>
          <span>회사 아이디</span>
          <span>{userInfo.usrId || "-"}</span>

          <span>회사명</span>
          <span>{userInfo.usrCompanyName}</span>
        </div>
        <div>
          <span>회원명</span>
          <span>{maskName(userInfo.usrName)}</span>

          <span>회원 이메일</span>
          <span>{maskEmail(userInfo.usrEmail)}</span>
        </div>
        <div>
          <span>최초 등록일</span>
          <span>{userInfo.usrRegistDate}</span>

          <span>마지막 수정일</span>
          <span>{userInfo.usrModifyDate || "-"}</span>
        </div>
        {isDeletedUser && (
          <div>
            <span>삭제일</span>
            <span>{userInfo.usrDelDate}</span>

            <span>삭제 사유</span>
            <span>{userInfo.usrDelReason}</span>
          </div>
        )}
      </section>
      <section>
        <span>참여 설문조사 목록</span>
        {/* TODO: [29-7] 해당 사용자의 참여 설문조사 목록 조회 */}
        <table>
          <thead>
            <tr>
              <th>순번</th>
              <th>설문명</th>
              <th>제출 상태</th>
              <th>제출 날짜</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan={4}>참여한 설문조사가 없습니다.</td>
            </tr>
          </tbody>
        </table>
      </section>
      <section>
        <span>비밀번호 변경 이력</span>
        <table>
          <thead>
            <tr>
              <th>순번</th>
              <th>변경일</th>
              <th>변경자</th>
              <th>변경 사유</th>
            </tr>
          </thead>
          <tbody>
            {passwordChangeHistory?.length === 0 ? (
              <tr>
                <td colSpan={4}>변경 내역이 없습니다.</td>
              </tr>
            ) : (
              passwordChangeHistory.map((history, index) => (
                <tr key={history.pchId}>
                  <td>{index + 1}</td>
                  <td>{history.pchDate}</td>
                  {/* <td>{history.pchEditor}</td> */}
                  <td>{history.pchEditor}</td>
                  <td>{history.pchReason}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </section>
      {!isDeletedUser && (
        <section>
          <button
            type="button"
            onClick={buttonClickHandler.bind(this, "password")}>
            비밀번호 변경
          </button>
          <button
            type="button"
            onClick={buttonClickHandler.bind(this, "delete")}
            disabled={isDeletedUser}>
            삭제
          </button>
        </section>
      )}

      {showPopup === "password" && (
        // TODO: [29-5]관리자가 비밀번호 변경 수행시 난수 비밀번호 생성 및 DB의 수정자에 관리자 아이디, 변경 사유 보내기
        // TODO: [29-5]해당 사용자에게 이메일로 변경 사유 및 난수 비밀번호 전송
        // TODO: [29-5]관리자에게 비밀번호 변경을 당한 사용자는 직후 로그인 때 비밀번호 재설정 필수
        <div>
          <div>
            <h2>비밀번호 변경</h2>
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
            <button type="button" onClick={closeButtonClickHandler}>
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
            <h2>사용자 계정 삭제</h2>
          </div>
          <div>
            <textarea
              value={deleteReason}
              maxLength={100}
              onChange={(event) => setDeleteReason(event.target.value)}
              placeholder="삭제 사유를 입력하세요."
              disabled={isLoading}
            />
            {isLoading && <div>로딩 중...</div>}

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
              삭제
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default UserInfo;
