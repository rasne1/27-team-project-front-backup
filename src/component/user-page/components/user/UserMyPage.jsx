import { useEffect, useState, useRef } from "react";
import { MessageInput } from "../../../template/MessageInput.jsx";
import InfoChange from "./component/InfoChange";
import {
  userFetchMyInfo,
  userFetchUpdateMyPassword,
  userFetchUpdateMyInfo,
  userFetchWithdrawMyInfo,
  userFetchUpdateMyEmail,
} from "../../../../https/user/userFetch";
import {
  emailDuplicateFetch,
  emailAuthCodeSendFetch,
} from "../../../../https/user/userRegistFetch";
import { useNavigate, useSearchParams } from "react-router-dom";
import styles from "../../css/userPage.module.css";
import { REGEX } from "../../../../utils/regex";
import EmailChange from "./component/EmailChange";
import { useDispatch } from "react-redux";
import { loginInfoActions } from "../../../../toolkit/slices/loginInfoSlice.js";

const passwordValidator = (password) => {
  const isSizeValid = REGEX.SIZE.test(password);
  const isNumberValid = REGEX.NUMBER.test(password);
  const isSpecialValid = REGEX.SPECIAL_CHAR.test(password);
  const isUpperLowerValid = REGEX.UPPER_LOWER.test(password);

  if (isSizeValid && isNumberValid && isSpecialValid && isUpperLowerValid) {
    return { error: false, content: "사용 가능한 비밀번호입니다." };
  }

  return {
    upperLowerCase: { error: !isUpperLowerValid, content: "영문 대소문자" },
    number: { error: !isNumberValid, content: "숫자" },
    special: { error: !isSpecialValid, content: "특수문자" },
    size: { error: !isSizeValid, content: "8자리 이상" },
  };
};

const confirmPasswordCheck = (password, confirmPassword) => {
  if (!password || !confirmPassword) {
    return null;
  }

  const isMatch = password === confirmPassword;

  return {
    error: !isMatch,
    content: isMatch
      ? "비밀번호가 일치합니다."
      : "비밀번호가 일치하지 않습니다.",
  };
};

const UserMyPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();

  const emailFormRef = useRef({});
  const emailTimerRef = useRef();
  const isForcePasswordChange = searchParams.get("forcePassword") === "Y";

  const [showPopup, setShowPopup] = useState();
  const [usrId, setUsrId] = useState();
  const [usrName, setUsrName] = useState("");
  const [usrCompanyName, setUsrCompanyName] = useState("");
  const [usrEmail, setUsrEmail] = useState();
  const [changeValue, setChangeValue] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [deleteReason, setDeleteReason] = useState("");
  const [isDelete, setIsDelete] = useState(false);
  const [surveyHistory, setSurveyHistory] = useState([]);
  const [passwordChangeHistory, setPasswordChangeHistory] = useState([]);
  const [passwordInfo, setPasswordInfo] = useState({
    currentPassword: "",
    newPassword: "",
    newPasswordConfirm: "",
  });
  const [passwordMessage, setPasswordMessage] = useState({
    newPassword: null,
    newPasswordConfirm: null,
  });
  const [isPasswordChanging, setIsPasswordChanging] = useState(false);
  const [emailMessage, setEmailMessage] = useState({
    email: null,
    authenticateCode: null,
  });

  useEffect(() => {
    if (isForcePasswordChange) {
      setShowPopup("password");
      setIsLoading(false);

      return;
    }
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
        setSurveyHistory(userResult.body.surveyHistory || []);
        setPasswordChangeHistory(userResult.body.passwordChangeHistory || []);
      } finally {
        setIsLoading(false);
      }
    };
    loadMyInfo();
  }, [isForcePasswordChange]);

  const getSurveyTypeName = (envId) => {
    const surveyTypeMap = {
      DEMAND: "demand",
      PRE: "pre",
      POST: "post",
      SATISFACTION: "satisfaction",
      "070100": "demand",
      "070200": "pre",
      "070300": "post",
      "070400": "satisfaction",
      "0301": "demand",
      "0302": "prepost",
      "0303": "satisfaction",
    };
    return surveyTypeMap[envId] || envId || "-";
  };

  useEffect(() => {
    if (showPopup !== "email") {
      return;
    }

    emailFormRef.current.email?.nextElementSibling?.setAttribute(
      "disabled",
      "disabled",
    );
    emailFormRef.current.authenticateCode?.nextElementSibling?.setAttribute(
      "disabled",
      "disabled",
    );
    emailFormRef.current.authenticateCode?.setAttribute("disabled", "disabled");
  }, [showPopup]);

  const buttonClickHandler = (func) => {
    if (isForcePasswordChange && func !== "password") {
      return;
    }

    setChangeValue("");
    setShowPopup(func);
  };

  const closeButtonClickHandler = () => {
    if (isForcePasswordChange || isDelete || isPasswordChanging) {
      return;
    }
    setChangeValue("");
    setDeleteReason("");
    setPasswordInfo({
      currentPassword: "",
      newPassword: "",
      newPasswordConfirm: "",
    });
    setPasswordMessage({
      newPassword: null,
      newPasswordConfirm: null,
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

  const onChangeEmailHandler = () => {
    const emailValue = emailFormRef.current.email?.value || "";
    setChangeValue(emailValue);

    emailFormRef.current.email?.nextElementSibling?.setAttribute(
      "disabled",
      "disabled",
    );
    emailFormRef.current.authenticateCode?.nextElementSibling?.setAttribute(
      "disabled",
      "disabled",
    );
    emailFormRef.current.authenticateCode?.setAttribute("disabled", "disabled");

    if (emailFormRef.current.authenticateCode) {
      emailFormRef.current.authenticateCode.value = "";
    }

    setEmailMessage((prev) => ({ ...prev, authenticateCode: null }));

    if (emailTimerRef.current) {
      clearTimeout(emailTimerRef.current);
    }

    if (emailMessage.email !== null) {
      setEmailMessage((prev) => ({ ...prev, email: null }));
    }

    if (emailValue === "") {
      return;
    }

    emailTimerRef.current = setTimeout(async () => {
      if (!REGEX.EMAIL.test(emailValue)) {
        setEmailMessage((prev) => ({
          ...prev,
          email: { error: true, content: "이메일 형식이 아닙니다." },
        }));
        return;
      }

      if (emailValue === usrEmail) {
        setEmailMessage((prev) => ({
          ...prev,
          email: { error: true, content: "현재 이메일과 동일합니다." },
        }));
        return;
      }

      const fetchResult = await emailDuplicateFetch(emailValue);

      setEmailMessage((prev) => ({
        ...prev,
        email: { error: fetchResult.error, content: fetchResult.message },
      }));

      if (fetchResult?.error !== true) {
        emailFormRef.current.email?.nextElementSibling?.removeAttribute(
          "disabled",
        );
      }
    }, 700);
  };

  const onClickEmailAuthSendHandler = async () => {
    const emailValue = emailFormRef.current.email?.value || "";

    const fetchResult = await emailAuthCodeSendFetch(emailValue);

    setEmailMessage((prev) => ({
      ...prev,
      email: { error: fetchResult.error, content: fetchResult.message },
    }));

    if (fetchResult?.error === true) {
      return;
    }

    emailFormRef.current.authenticateCode?.removeAttribute("disabled");
    emailFormRef.current.authenticateCode?.nextElementSibling?.removeAttribute(
      "disabled",
    );
  };

  const onClickEmailAuthCheckHandler = async () => {
    const authCodeValue = emailFormRef.current.authenticateCode?.value || "";

    if (!authCodeValue.trim()) {
      setEmailMessage((prev) => ({
        ...prev,
        authenticateCode: {
          error: true,
          content: "인증번호를 입력하세요.",
        },
      }));
      return;
    }

    setEmailMessage((prev) => ({
      ...prev,
      authenticateCode: {
        error: false,
        content: "인증번호를 입력했습니다.",
      },
    }));
  };

  const emailChangeButtonClickHandler = async () => {
    const nextEmail = emailFormRef.current.email?.value || "";
    const authCode = emailFormRef.current.authenticateCode?.value || "";

    if (
      emailMessage.email?.error ||
      emailMessage.authenticateCode?.error !== false
    ) {
      alert("이메일 인증을 완료해주세요.");
      return;
    }

    const updateResult = await userFetchUpdateMyEmail({
      usrEmail: nextEmail,
      authCode,
    });

    if (updateResult.errors || !updateResult.body) {
      alert(updateResult.errors || "이메일을 변경하지 못했습니다.");
      return;
    }

    sessionStorage.setItem("accessToken", updateResult.body.token);
    setUsrEmail(updateResult.body.user?.usrEmail || "");
    closeButtonClickHandler();
  };

  const passwordInputChangeHandler = (event) => {
    const { name, value } = event.target;
    const nextPasswordInfo = { ...passwordInfo, [name]: value };

    setPasswordInfo(nextPasswordInfo);

    if (name === "newPassword") {
      setPasswordMessage({
        newPassword: value === "" ? null : passwordValidator(value),
        newPasswordConfirm: confirmPasswordCheck(
          value,
          nextPasswordInfo.newPasswordConfirm,
        ),
      });
      return;
    }

    if (name === "newPasswordConfirm") {
      setPasswordMessage((prevMessage) => ({
        ...prevMessage,
        newPasswordConfirm: confirmPasswordCheck(
          nextPasswordInfo.newPassword,
          value,
        ),
      }));
    }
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

    const newPasswordMessage = passwordValidator(newPassword);
    const newPasswordConfirmMessage = confirmPasswordCheck(
      newPassword,
      newPasswordConfirm,
    );
    const hasPasswordError =
      newPasswordMessage?.error === true
        ? newPasswordMessage.error
        : Object.values(newPasswordMessage).some(
            (item) => item?.error === true,
          );

    if (hasPasswordError || newPasswordConfirmMessage?.error) {
      setPasswordMessage({
        newPassword: newPasswordMessage,
        newPasswordConfirm: newPasswordConfirmMessage,
      });
      alert("새 비밀번호 규정을 확인해주세요.");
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
      dispatch(loginInfoActions.clearLoginInfo());
      alert("비밀번호가 변경되었습니다. 다시 로그인해주세요.");
      navigate("/", { replace: true });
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

  if (isForcePasswordChange) {
    return (
      <div className={styles.wrapper}>
        <div className={styles.modalOverlay}>
          <div className={styles.modalBox}>
            <div>
              <h2>비밀번호 변경</h2>
            </div>
            <div className={styles.infoChangeField}>
              <MessageInput
                id="currentPassword"
                label="현재 비밀번호"
                name="currentPassword"
                type="password"
                value={passwordInfo.currentPassword}
                onChange={passwordInputChangeHandler}
                placeholder="현재 비밀번호를 입력하세요."
                disabled={isPasswordChanging}
              />
              <MessageInput
                id="newPassword"
                label="새 비밀번호"
                name="newPassword"
                type="password"
                value={passwordInfo.newPassword}
                onChange={passwordInputChangeHandler}
                message={passwordMessage.newPassword}
                placeholder="새 비밀번호를 입력하세요."
                disabled={isPasswordChanging}
              />
              <MessageInput
                id="newPasswordConfirm"
                label="새 비밀번호 확인"
                name="newPasswordConfirm"
                type="password"
                value={passwordInfo.newPasswordConfirm}
                onChange={passwordInputChangeHandler}
                message={passwordMessage.newPasswordConfirm}
                placeholder="새 비밀번호를 다시 입력하세요."
                disabled={isPasswordChanging}
              />
              <div className={styles.resultCount}>
                비밀번호 변경 후 다시 로그인해야 합니다.
              </div>
            </div>
            <div className={styles.buttonArea}>
              <button
                type="button"
                className="submit-btn"
                onClick={passwordChangeButtonClickHandler}
                disabled={isPasswordChanging}>
                변경
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return <div className={styles.wrapper}>불러오는 중...</div>;
  }

  return (
    <div className={styles.wrapper}>
        <section className={styles.infoPanel}>
          {/* TODO: [74-1]아이디를 제외한 나머지 수정 가능: 이메일만 남음 */}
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
              className="ok-btn"
              onClick={() => {
                buttonClickHandler("name", usrName);
              }}>
              회원명 변경
            </button>
            <button
              type="button"
              className="ok-btn"
              onClick={() => {
                buttonClickHandler("company", usrCompanyName);
              }}>
              회사명 변경
            </button>

            {/* TODO: [74-2, 75-2]이메일 수정은 이메일 인증(인증번호) 필요{EmailChange.jsx} */}
            {/* TODO: [74-2, 75-1]이메일 수정하면 로그아웃 -> 로그인 때 이메일 인증 완료했는지 확인 */}
            <button
              type="button"
              className="ok-btn"
              onClick={() => {
                buttonClickHandler("email");
              }}>
              이메일 변경
            </button>
          </div>
        </section>
        <section className={styles.buttonArea}>
          <div className={styles.buttonArea}>
            <button
              type="button"
              className="ok-btn"
              onClick={() => buttonClickHandler("password")}>
              비밀번호 변경
            </button>
            <button
              type="button"
              className="cancel-btn"
              onClick={() => buttonClickHandler("withdraw")}>
              탈퇴
            </button>
          </div>
        </section>
        <section className={styles.tableSection}>
          <div className={`${styles.tableArea} ${styles.tableScroll}`}>
            <table>
              {/* TODO: [77-1]사용자 본인이 참여한 설문 조회 */}
              <thead>
                <tr>
                  <th>순번</th>
                  {/* TODO: [77-2]설문명 누르면 설문 내용과 응답 내용 조회 */}
                  <th>설문명</th>
                  <th>설문 유형</th>
                  <th>설문 기간(시작날짜-종료날짜)</th>
                  {/* TODO: [78-1]설문 기간이 종료되지 않았으면 제출 철회 가능 */}
                  {/* TODO: [78-2]제출 철회한 설문은 재응답 불가 */}
                  <th>비고</th>
                </tr>
              </thead>
              <tbody>
                {surveyHistory.length === 0 ? (
                  <tr>
                    <td colSpan={5}>참여한 설문조사가 없습니다.</td>
                  </tr>
                ) : (
                  surveyHistory.map((survey, index) => (
                    <tr key={survey.svId}>
                      <td>{surveyHistory.length - index}</td>
                      <td>{survey.svTitle}</td>
                      <td>{getSurveyTypeName(surveyHistory.envId)}</td>
                      <td>
                        {surveyHistory.svStartDate} - {surveyHistory.svEndDate}
                      </td>
                      <td></td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
          {/* 참여 설문 테이블 */}
          {/* 참여 설문 조회 */}
          {/* 참여 설문 취소 */}
        </section>
        <section className={styles.tableSection}>
          <span className={styles.resultCount}>비밀번호 변경 이력</span>
          <div className={`${styles.tableArea} ${styles.tableScroll}`}>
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
                {passwordChangeHistory.length === 0 ? (
                  <tr>
                    <td colSpan={4}>변경 내역이 없습니다.</td>
                  </tr>
                ) : (
                  passwordChangeHistory.map((history, index) => (
                    <tr key={history.pchId}>
                      <td>{index + 1}</td>
                      <td>{history.pchDate}</td>
                      <td>{history.pchEditor}</td>
                      <td>{history.pchReason}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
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
                  className="cancel-btn"
                  onClick={closeButtonClickHandler}
                  disabled={isDelete}>
                  취소
                </button>
                <button
                  type="button"
                  className="cancel-btn"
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
              <div className={styles.infoChangeField}>
                <MessageInput
                  id="currentPassword"
                  label="현재 비밀번호"
                  name="currentPassword"
                  type="password"
                  value={passwordInfo.currentPassword}
                  onChange={passwordInputChangeHandler}
                  placeholder="현재 비밀번호를 입력하세요."
                  disabled={isPasswordChanging}
                />
                <MessageInput
                  id="newPassword"
                  label="새 비밀번호"
                  name="newPassword"
                  type="password"
                  value={passwordInfo.newPassword}
                  onChange={passwordInputChangeHandler}
                  message={passwordMessage.newPassword}
                  placeholder="새 비밀번호를 입력하세요."
                  disabled={isPasswordChanging}
                />
                <MessageInput
                  id="newPasswordConfirm"
                  label="새 비밀번호 확인"
                  name="newPasswordConfirm"
                  type="password"
                  value={passwordInfo.newPasswordConfirm}
                  onChange={passwordInputChangeHandler}
                  message={passwordMessage.newPasswordConfirm}
                  placeholder="새 비밀번호를 다시 입력하세요."
                  disabled={isPasswordChanging}
                />
                <div className={styles.resultCount}>
                  비밀번호 변경 후 다시 로그인해야 합니다.
                </div>
              </div>
              <div className={styles.buttonArea}>
                {!isForcePasswordChange && (
                  <button
                    type="button"
                    className="cancel-btn"
                    onClick={closeButtonClickHandler}
                    disabled={isPasswordChanging}>
                    취소
                  </button>
                )}
                <button
                  type="button"
                  className="submit-btn"
                  onClick={passwordChangeButtonClickHandler}
                  disabled={isPasswordChanging}>
                  변경
                </button>
              </div>
            </div>
          </div>
        )}
        {showPopup === "email" && (
          <div className={styles.modalOverlay}>
            <div className={styles.modalBox}>
              <div>
                <h2>이메일 변경</h2>
              </div>
              <EmailChange
                currentEmail={usrEmail}
                formRef={emailFormRef}
                message={emailMessage}
                value={changeValue}
                onChangeEmail={onChangeEmailHandler}
                onClose={closeButtonClickHandler}
                onChangeButtonClick={emailChangeButtonClickHandler}
                onClickEmailAuthSend={onClickEmailAuthSendHandler}
                onClickEmailAuthCheck={onClickEmailAuthCheckHandler}
              />
            </div>
          </div>
        )}
      </div>
    );
};

export default UserMyPage;
