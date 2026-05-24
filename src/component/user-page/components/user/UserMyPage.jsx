import { useEffect, useState } from "react";
import InfoChange from "./component/InfoChange";
import {
  userFetchMyInfo,
  userFetchUpdateMyPassword,
  userFetchUpdateMyInfo,
  userFetchWithdrawMyInfo,
} from "../../../../https/user/userFetch";
import { useNavigate } from "react-router-dom";
import { REGEX } from "../../../../utils/regex";
import styles from "../../css/userPage.module.css";
const UserMyPage = () => {
  const navigate = useNavigate();
  const [showPopup, setShowPopup] = useState();
  const [usrId, setUsrId] = useState();
  const [usrName, setUsrName] = useState("");
  const [usrCompanyName, setUsrCompanyName] = useState("");
  const [usrEmail, setUsrEmail] = useState();
  const [changeValue, setChangeValue] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [deleteReason, setDeleteReason] = useState("");
  const [isDelete, setIsDelete] = useState(false);
  const [passwordInfo, setPasswordInfo] = useState({
    currentPassword: "",
    newPassword: "",
    newPasswordConfirm: "",
  });
  const [isPasswordChanging, setIsPasswordChanging] = useState(false);
  useEffect(() => {
    const loadMyInfo = async () => {
      setIsLoading(true);

      try {
        const userResult = await userFetchMyInfo();

        if (userResult.errors || !userResult.body) {
          alert(userResult.errors || "내 정보를 찾을 수 없습니다.");
          return;
        }
        setUsrId(userResult.body.usrId || "");
        setUsrName(userResult.body.usrName || "");
        setUsrCompanyName(userResult.body.usrCompanyName || "");
        setUsrEmail(userResult.body.usrEmail || "");
      } finally {
        setIsLoading(false);
      }
    };
    loadMyInfo();
  }, []);

  if (isLoading) {
    return <div className={styles.wrapper}>불러오는 중...</div>;
  }

  const buttonClickHandler = (func) => {
    setChangeValue("");
    setShowPopup(func);
  };

  const closeButtonClickHandler = () => {
    if (isDelete || isPasswordChanging) {
      return;
    }
    setChangeValue("");
    setDeleteReason("");
    setPasswordInfo({
      currentPassword: "",
      newPassword: "",
      newPasswordConfirm: "",
    });
    setShowPopup();
  };

  const changeButtonClickHandler = async () => {
    const nextValue = changeValue.trim();

    if (!nextValue) {
      alert("변경할 값을 입력하세요.");
      return;
    }

    const nextMyInfo = {
      usrName: showPopup === "name" ? nextValue : usrName,
      usrCompanyName: showPopup === "company" ? nextValue : usrCompanyName,
    };

    const updateResult = await userFetchUpdateMyInfo(nextMyInfo);

    if (updateResult.errors || !updateResult.body) {
      alert(updateResult.errors || "회원 정보를 수정하지 못했습니다.");
      return;
    }

    sessionStorage.setItem("accessToken", updateResult.body.token);

    setUsrName(updateResult.body.user?.usrName || "");
    setUsrCompanyName(updateResult.body.user?.usrCompanyName || "");
    closeButtonClickHandler();
  };

  const passwordInputChangeHandler = (event) => {
    const { name, value } = event.target;
    setPasswordInfo((prev) => ({ ...prev, [name]: value }));
  };

  const passwordChangeButtonClickHandler = async () => {
    const currentPassword = passwordInfo.currentPassword;
    const newPassword = passwordInfo.newPassword;
    const newPasswordConfirm = passwordInfo.newPasswordConfirm;

    if (isPasswordChanging) {
      return;
    }

    if (
      !currentPassword.trim() ||
      !newPassword.trim() ||
      !newPasswordConfirm.trim()
    ) {
      alert("비밀번호를 모두 입력하세요.");
      return;
    }

    if (newPassword !== newPasswordConfirm) {
      alert("새 비밀번호가 일치하지 않습니다.");
      return;
    }

    const isValidPassword =
      REGEX.size.test(newPassword) &&
      REGEX.number.test(newPassword) &&
      REGEX.specialChar.test(newPassword) &&
      REGEX.upperLowerCase.test(newPassword);

    if (!isValidPassword) {
      alert("새 비밀번호는 8자리 이상, 숫자, 특수문자, 영문 대소문자를 포함해야 합니다.");
      return;
    }

    setIsPasswordChanging(true);

    try {
      const updateResult = await userFetchUpdateMyPassword({
        currentPassword,
        newPassword,
      });

      if (updateResult.errors || !updateResult.body) {
        alert(updateResult.errors || "비밀번호를 변경하지 못했습니다.");
        return;
      }

      sessionStorage.removeItem("accessToken");
      alert("비밀번호가 변경되었습니다. 다시 로그인해주세요.");
      navigate("/");
    } finally {
      setIsPasswordChanging(false);
    }
  };

  const withdrawButtonClickHandler = async () => {
    const reason = deleteReason.trim();

    if (isDelete) {
      return;
    }

    if (!reason) {
      alert("탈퇴 사유를 입력하세요.");
      return;
    }

    setIsDelete(true);

    try {
      const withdrawResult = await userFetchWithdrawMyInfo(reason);

      if (withdrawResult.errors || !withdrawResult.body) {
        alert(withdrawResult.errors || "회원 탈퇴에 실패했습니다.");
        return;
      }

      sessionStorage.removeItem("accessToken");
      alert("탈퇴가 완료됐습니다. 첫 화면으로 돌아갑니다.");
      navigate("/");
    } finally {
      setIsDelete(false);
    }
  };
  // TODO: [72-1]해당 페이지 입장시 비밀번호 인증{PasswordCheck.jsx}
  // TODO: [72-3]5회 이상 틀리면 로그아웃 및 로그인 제한 30분

  return (
    <div className={styles.wrapper}>
      <section className={styles.infoPanel}>
        {/* TODO: [74-1]아이디를 제외한 나머지 수정 가능 */}
        <div className={styles.infoGrid}>
          <span className={styles.infoLabel}>아이디</span>
          <span className={styles.infoValue}>{usrId || "-"}</span>

          <span className={styles.infoLabel}>회원명</span>
          <span className={styles.infoValue}>{usrName || "-"}</span>

          <span className={styles.infoLabel}>회사명</span>
          <span className={styles.infoValue}>{usrCompanyName || "-"}</span>

          <span className={styles.infoLabel}>이메일</span>
          <span className={styles.infoValue}>{usrEmail || "-"}</span>
        </div>
        <div className={styles.infoActions}>
          <button
            type="button"
            className={styles.primaryButton}
            onClick={() => {
              buttonClickHandler("name", usrName);
            }}>
            회원명 변경
          </button>
          <button
            type="button"
            className={styles.primaryButton}
            onClick={() => {
              buttonClickHandler("company", usrCompanyName);
            }}>
            회사명 변경
          </button>

          {/* TODO: [74-2, 75-2]이메일 수정은 이메일 인증(인증번호) 필요{EmailChange.jsx} */}
          {/* TODO: [74-2, 75-1]이메일 수정하면 로그아웃 -> 로그인 때 이메일 인증 완료했는지 확인 */}
          <button type="button" className={styles.primaryButton}>
            이메일 변경
          </button>
        </div>
      </section>
      <section className={styles.buttonArea}>
        <div className={styles.buttonArea}>
          {/* TODO: [73-3]비밀번호 변경하면 로그아웃 후 재로그인 */}
          <button
            type="button"
            className={styles.primaryButton}
            onClick={() => buttonClickHandler("password")}>
            비밀번호 변경
          </button>
          <button
            type="button"
            className={styles.dangerButton}
            onClick={() => buttonClickHandler("withdraw")}>
            탈퇴
          </button>
        </div>
      </section>
      <section className={styles.tableSection}>
        <div className={styles.tableArea}>
          <table>
            {/* TODO: [77-1]사용자 본인이 참여한 설문 조회 */}
            <thead>
              <tr>
                <th>순번</th>
                {/* TODO: [77-2]설문명 누르면 설문 내용과 응답 내용 조회 */}
                <th>설문명</th>
                <th>설문 기간(시작날짜-종료날짜)</th>
                {/* TODO: [78-1]설문 기간이 종료되지 않았으면 제출 철회 가능 */}
                {/* TODO: [78-2]제출 철회한 설문은 재응답 불가 */}
                <th>제출 철회</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td></td>
                <td></td>
                <td></td>
                <td></td>
              </tr>
            </tbody>
          </table>
        </div>
        {/* 참여 설문 테이블 */}
        {/* 참여 설문 조회 */}
        {/* 참여 설문 취소 */}
      </section>
      {showPopup === "name" && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalBox}>
            <InfoChange
              title="회원명 변경"
              label="회원명"
              currentValue={usrName}
              value={changeValue}
              onChange={(event) => setChangeValue(event.target.value)}
              onClose={closeButtonClickHandler}
              onChangeButtonClick={changeButtonClickHandler}
            />
          </div>
        </div>
      )}
      {showPopup === "company" && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalBox}>
            <InfoChange
              title="회사명 변경"
              label="회사명"
              currentValue={usrCompanyName}
              value={changeValue}
              onChange={(event) => setChangeValue(event.target.value)}
              onClose={closeButtonClickHandler}
              onChangeButtonClick={changeButtonClickHandler}
            />
          </div>
        </div>
      )}
      {showPopup === "withdraw" && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalBox}>
            <div>
              <h2>사용자 계정 탈퇴</h2>
            </div>
            <div className={styles.searchArea}>
              <div className={styles.resultCount}>
                탈퇴는 되돌릴 수 없으며, 설문 참여 기록은 사라지지 않습니다.
                탈퇴 후 동일한 이메일, 아이디로 가입해도 이전 설문 참여 기록은
                조회되지 않습니다.
              </div>
              <textarea
                value={deleteReason}
                maxLength={100}
                onChange={(event) => setDeleteReason(event.target.value)}
                placeholder="삭제 사유를 입력하세요."
                disabled={isDelete}
              />
            </div>
            <div className={styles.buttonArea}>
              <button
                type="button"
                className={styles.outlineButton}
                onClick={closeButtonClickHandler}
                disabled={isDelete}>
                취소
              </button>
              <button
                type="button"
                className={styles.dangerButton}
                onClick={withdrawButtonClickHandler}
                disabled={isDelete}>
                탈퇴
              </button>
            </div>
          </div>
        </div>
      )}
      {showPopup === "password" && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalBox}>
            <div>
              <h2>비밀번호 변경</h2>
            </div>
            <div className={styles.searchArea}>
              <label className={styles.filterField} htmlFor="currentPassword">
                <span>현재 비밀번호</span>
                <input
                  id="currentPassword"
                  name="currentPassword"
                  type="password"
                  value={passwordInfo.currentPassword}
                  onChange={passwordInputChangeHandler}
                  placeholder="현재 비밀번호를 입력하세요."
                  disabled={isPasswordChanging}
                />
              </label>
              <label className={styles.filterField} htmlFor="newPassword">
                <span>새 비밀번호</span>
                <input
                  id="newPassword"
                  name="newPassword"
                  type="password"
                  value={passwordInfo.newPassword}
                  onChange={passwordInputChangeHandler}
                  placeholder="새 비밀번호를 입력하세요."
                  disabled={isPasswordChanging}
                />
              </label>
              <label
                className={styles.filterField}
                htmlFor="newPasswordConfirm">
                <span>새 비밀번호 확인</span>
                <input
                  id="newPasswordConfirm"
                  name="newPasswordConfirm"
                  type="password"
                  value={passwordInfo.newPasswordConfirm}
                  onChange={passwordInputChangeHandler}
                  placeholder="새 비밀번호를 다시 입력하세요."
                  disabled={isPasswordChanging}
                />
              </label>
              <div className={styles.resultCount}>
                비밀번호 변경 후 다시 로그인해야 합니다.
              </div>
            </div>
            <div className={styles.buttonArea}>
              <button
                type="button"
                className={styles.outlineButton}
                onClick={closeButtonClickHandler}
                disabled={isPasswordChanging}>
                취소
              </button>
              <button
                type="button"
                className={styles.primaryButton}
                onClick={passwordChangeButtonClickHandler}
                disabled={isPasswordChanging}>
                변경
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserMyPage;
