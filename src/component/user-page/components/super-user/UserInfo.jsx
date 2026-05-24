import { useEffect, useState } from "react";
import {
  userFetchChangePassword,
  userFetchDelete,
  userFetchInfo,
} from "../../../../https/user/userFetch";
import { useParams, useNavigate } from "react-router-dom";
import styles from "../../css/userPage.module.css";

const UserInfo = () => {
  const navigate = useNavigate();
  const { userPkId, adminPkId } = useParams();
  const accountPkId = adminPkId || userPkId;
  const accountType = adminPkId ? "ADMIN" : "USER";
  const isAdminAccount = accountType === "ADMIN";
  const [showPopup, setShowPopup] = useState();
  const [userInfo, setUserInfo] = useState();
  const [deleteReason, setDeleteReason] = useState("");
  const [passwordChangeReason, setPasswordChangeReason] = useState("");
  const [isLoading, setIsLoading] = useState();

  useEffect(() => {
    const loadUserInfo = async () => {
      const userResult = await userFetchInfo(accountPkId, accountType);
      if (!userResult.errors) {
        setUserInfo(userResult.body);
      } else {
        alert(userResult.errors);
      }
    };
    loadUserInfo();
  }, [accountPkId, accountType]);

  if (!userInfo) {
    return <div className={styles.wrapper}>불러오는 중...</div>;
  }

  const SUPER_ADMIN_ROLE = "020100";
  const loginTokenPayload = JSON.parse(
    atob(sessionStorage.getItem("accessToken").split(".")[1]),
  );
  const loginAdminRoles = loginTokenPayload.roles;
  const loginUserId = loginTokenPayload.usrId;
  const targetIsLoginUser = userInfo.usrId === loginUserId;

  const passwordChangeHistory = userInfo.passwordChangeHistory || [];
  const usrStatus = userInfo.usrStatus?.envId?.trim();
  const isDeletedUser = usrStatus === "030200";
  const targetUserIsSuperAdmin = userInfo.roles?.includes(SUPER_ADMIN_ROLE);
  const loginUserIsSuperAdmin = loginAdminRoles.includes(SUPER_ADMIN_ROLE);

  const canDeleteUser =
    !isDeletedUser &&
    (isAdminAccount
      ? loginUserIsSuperAdmin &&
        !targetUserIsSuperAdmin &&
        userInfo.usrId !== loginUserId
      : !targetUserIsSuperAdmin || loginUserIsSuperAdmin);

  const deleteButtonClickHandler = async () => {
    const reason = deleteReason.trim();

    if (isLoading) {
      return;
    }

    if (!isAdminAccount && !reason) {
      alert("삭제 사유를 입력하세요.");
      return;
    }

    setIsLoading(true);

    try {
      const deleteResult = await userFetchDelete(
        accountPkId,
        reason,
        accountType,
      );
      if (deleteResult.errors || deleteResult.error) {
        alert(deleteResult.errors || deleteResult.error);
        return;
      }

      if (isAdminAccount) {
        alert("관리자 계정이 삭제되었습니다.");
        navigate("/user-list");
        return;
      }

      const userResult = await userFetchInfo(accountPkId, accountType);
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

    if (!isAdminAccount && !reason) {
      alert("비밀번호 변경 사유를 입력하세요.");
      return;
    }

    setIsLoading(true);

    try {
      const changeResult = await userFetchChangePassword(
        accountPkId,
        reason,
        accountType,
      );
      if (changeResult.errors || changeResult.error) {
        alert(changeResult.errors || changeResult.error);
        return;
      }

      const userResult = await userFetchInfo(accountPkId, accountType);
      setUserInfo(userResult.body);
      setPasswordChangeReason("");
      setShowPopup();
      alert("임시 비밀번호가 계정 이메일로 전송되었습니다.");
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
    if (isLoading) {
      return;
    }

    if (func === "delete" && !canDeleteUser) {
      alert("슈퍼 관리자 계정은 슈퍼 관리자만 삭제할 수 있습니다.");
      return;
    }

    if (func === "delete" && isAdminAccount) {
      const confirmed = window.confirm(
        "정말 이 관리자 계정을 삭제하시겠습니까? 삭제된 관리자 계정은 복구할 수 없습니다.",
      );

      if (!confirmed) {
        return;
      }

      deleteButtonClickHandler();

      return;
    }

    if (func === "password" && isAdminAccount && targetIsLoginUser) {
      alert("본인 계정의 비밀번호는 초기화할 수 없습니다.");
      return;
    }

    if (func === "password" && isAdminAccount) {
      const confirmed = window.confirm(
        "이 관리자 계정의 비밀번호를 초기화하시겠습니까? 임시 비밀번호가 이메일로 전송됩니다.",
      );

      if (!confirmed) {
        return;
      }

      passwordChangeButtonClickHandler();

      return;
    }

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
    <div className={styles.wrapper}>
      <section className={styles.infoPanel}>
        <div className={styles.infoGrid}>
          <span className={styles.infoLabel}>회사 아이디</span>
          <span className={styles.infoValue}>{userInfo.usrId || "-"}</span>

          <span className={styles.infoLabel}>회사명</span>
          <span className={styles.infoValue}>{userInfo.usrCompanyName}</span>

          <span className={styles.infoLabel}>회원명</span>
          <span className={styles.infoValue}>{maskName(userInfo.usrName)}</span>

          <span className={styles.infoLabel}>회원 이메일</span>
          <span className={styles.infoValue}>
            {maskEmail(userInfo.usrEmail)}
          </span>

          <span className={styles.infoLabel}>최초 등록일</span>
          <span className={styles.infoValue}>{userInfo.usrRegistDate}</span>

          <span className={styles.infoLabel}>마지막 수정일</span>
          <span className={styles.infoValue}>
            {userInfo.usrModifyDate || "-"}
          </span>
        </div>
        {isDeletedUser && (
          <div className={styles.infoGrid}>
            <span className={styles.infoLabel}>삭제일</span>
            <span className={styles.infoValue}>{userInfo.usrDelDate}</span>

            <span className={styles.infoLabel}>삭제 사유</span>
            <span className={styles.infoValue}>{userInfo.usrDelReason}</span>
          </div>
        )}
      </section>
      {!isDeletedUser && (
        <section className={styles.buttonArea}>
          <button
            type="button"
            className={styles.primaryButton}
            onClick={buttonClickHandler.bind(this, "password")}
            disabled={isLoading || (isAdminAccount && targetIsLoginUser)}>
            비밀번호 변경
          </button>
          <button
            type="button"
            className={styles.dangerButton}
            onClick={buttonClickHandler.bind(this, "delete")}
            disabled={!canDeleteUser}>
            삭제
          </button>
        </section>
      )}
      {!isAdminAccount && (
        <>
          <section className={styles.tableSection}>
            <span className={styles.resultCount}>참여 설문조사 목록</span>
            {/* TODO: [29-7] 해당 사용자의 참여 설문조사 목록 조회 */}
            <div className={styles.tableArea}>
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
            </div>
          </section>

          <section className={styles.tableSection}>
            <span className={styles.resultCount}>비밀번호 변경 이력</span>
            <div className={styles.tableArea}>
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
            </div>
          </section>
        </>
      )}

      {showPopup === "password" && !isAdminAccount && (
        // TODO: [29-5]관리자에게 비밀번호 변경을 당한 사용자는 직후 로그인 때 비밀번호 재설정 필수
        // TODO: 어드민도 마찬가지.
        // TODO: 로그아웃도 필요(본인 것일 때만)
        <div className={styles.modalOverlay}>
          <div className={styles.modalBox}>
            <div>
              <h2>비밀번호 변경</h2>
            </div>
            <div className={styles.searchArea}>
              <textarea
                id="passwordChangeReason"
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
                onClick={closeButtonClickHandler}>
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

      {showPopup === "delete" && !isAdminAccount && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalBox}>
            <div>
              <h2>사용자 계정 삭제</h2>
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
                삭제
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserInfo;
