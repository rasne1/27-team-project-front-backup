import { useState, useRef } from "react";
import { useDispatch } from "react-redux";
import { MessageInput } from "../../../../template/MessageInput.jsx";
import { loginInfoActions } from "../../../../../toolkit/slices/loginInfoSlice.js";
import { REGEX } from "../../../../../utils/regex.js";
import {
  userFetchUpdateMyPassword,
  userFetchUpdateMyInfo,
  userFetchWithdrawMyInfo,
  userFetchUpdateMyEmail,
} from "../../../../../https/user/userFetch.js";
import {
  emailDuplicateFetch,
  emailAuthCodeSendFetch,
} from "../../../../../https/user/userRegistFetch";
import styles from "../../../css/userPage.module.css";
import { UserSkillList } from "./UserSkillList.jsx";
import { Input } from "../../../../template/Input.jsx";

const INITIAL_PASSWORD_INFO = {
  currentPassword: "",
  newPassword: "",
  newPasswordConfirm: "",
};
const INITIAL_PASSWORD_MSG = { newPassword: null, newPasswordConfirm: null };
const INITIAL_EMAIL_MSG = { email: null, authenticateCode: null };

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

const confirmPasswordCheck = (password, confirm) => {
  if (!password || !confirm) return null;
  const isMatch = password === confirm;
  return {
    error: !isMatch,
    content: isMatch
      ? "비밀번호가 일치합니다."
      : "비밀번호가 일치하지 않습니다.",
  };
};

export const UserMyPageEdit = ({
  userInfo,
  isForcePasswordChange,
  onCancel,
  onComplete,
  navigate,
}) => {
  const dispatch = useDispatch();
  const emailFormRef = useRef({});
  const emailTimerRef = useRef();
  const skillListRef = useRef();

  const [usrName, setUsrName] = useState(userInfo?.usrName ?? "");
  const [usrCompanyName, setUsrCompanyName] = useState(
    userInfo?.usrCompanyName ?? "",
  );
  const [usrEmail, setUsrEmail] = useState(userInfo?.usrEmail ?? "");

  const [showModal, setShowModal] = useState(null);
  const [modalInputValue, setModalInputValue] = useState("");

  const [deleteReason, setDeleteReason] = useState("");
  const [isDelete, setIsDelete] = useState(false);
  const [isPasswordChanging, setIsPasswordChanging] = useState(false);
  const [passwordInfo, setPasswordInfo] = useState(INITIAL_PASSWORD_INFO);
  const [passwordMessage, setPasswordMessage] = useState(INITIAL_PASSWORD_MSG);
  const [emailMessage, setEmailMessage] = useState(INITIAL_EMAIL_MSG);

  const openModal = (type) => {
    setModalInputValue(
      type === "name" ? usrName : type === "company" ? usrCompanyName : "",
    );
    setShowModal(type);
  };

  const closeModal = () => {
    setShowModal(null);
    setModalInputValue("");
    setPasswordInfo(INITIAL_PASSWORD_INFO);
    setPasswordMessage(INITIAL_PASSWORD_MSG);
    setEmailMessage(INITIAL_EMAIL_MSG);
    setDeleteReason("");
  };

  const handleSave = async () => {
    const success = await skillListRef.current?.save();
    onCancel();
    if (success === false) return;
    onComplete(null);
  };

  const handleInfoChange = async () => {
    const nextValue = modalInputValue.trim();
    if (!nextValue) {
      alert("변경할 값을 입력하세요.");
      return;
    }

    const result = await userFetchUpdateMyInfo({
      usrName: showModal === "name" ? nextValue : usrName,
      usrCompanyName: showModal === "company" ? nextValue : usrCompanyName,
    });
    if (result.errors || !result.body) {
      alert(result.errors || "회원 정보를 수정하지 못했습니다.");
      return;
    }
    sessionStorage.setItem("accessToken", result.body.token);
    if (showModal === "name") setUsrName(nextValue);
    if (showModal === "company") setUsrCompanyName(nextValue);
    closeModal();
  };

  const handleEmailInput = () => {
    const emailValue = emailFormRef.current.email?.value ?? "";
    emailFormRef.current.email?.nextElementSibling?.setAttribute(
      "disabled",
      "disabled",
    );
    emailFormRef.current.authenticateCode?.nextElementSibling?.setAttribute(
      "disabled",
      "disabled",
    );
    emailFormRef.current.authenticateCode?.setAttribute("disabled", "disabled");
    if (emailFormRef.current.authenticateCode)
      emailFormRef.current.authenticateCode.value = "";
    setEmailMessage((prev) => ({ ...prev, authenticateCode: null }));
    if (emailTimerRef.current) clearTimeout(emailTimerRef.current);
    if (emailMessage.email !== null)
      setEmailMessage((prev) => ({ ...prev, email: null }));
    if (!emailValue) return;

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
      if (!fetchResult?.error) {
        emailFormRef.current.email?.nextElementSibling?.removeAttribute(
          "disabled",
        );
      }
    }, 700);
  };

  const handleEmailAuthSend = async () => {
    const emailValue = emailFormRef.current.email?.value ?? "";
    const fetchResult = await emailAuthCodeSendFetch(emailValue);
    setEmailMessage((prev) => ({
      ...prev,
      email: { error: fetchResult.error, content: fetchResult.message },
    }));
    if (fetchResult?.error) return;
    emailFormRef.current.authenticateCode?.removeAttribute("disabled");
    emailFormRef.current.authenticateCode?.nextElementSibling?.removeAttribute(
      "disabled",
    );
  };

  const handleEmailAuthCheck = async () => {
    const authCodeValue = emailFormRef.current.authenticateCode?.value ?? "";
    if (!authCodeValue.trim()) {
      setEmailMessage((prev) => ({
        ...prev,
        authenticateCode: { error: true, content: "인증번호를 입력하세요." },
      }));
      return;
    }
    setEmailMessage((prev) => ({
      ...prev,
      authenticateCode: { error: false, content: "인증번호를 입력했습니다." },
    }));
  };

  const handleEmailChange = async () => {
    const nextEmail = emailFormRef.current.email?.value ?? "";
    const authCode = emailFormRef.current.authenticateCode?.value ?? "";
    if (
      emailMessage.email?.error ||
      emailMessage.authenticateCode?.error !== false
    ) {
      alert("이메일 인증을 완료해주세요.");
      return;
    }
    const result = await userFetchUpdateMyEmail({
      usrEmail: nextEmail,
      authCode,
    });
    if (result.errors || !result.body) {
      alert(result.errors || "이메일을 변경하지 못했습니다.");
      return;
    }
    sessionStorage.setItem("accessToken", result.body.token);
    setUsrEmail(result.body.user?.usrEmail ?? "");
    closeModal();
  };

  const handlePasswordInput = (e) => {
    const { name, value } = e.target;
    const next = { ...passwordInfo, [name]: value };
    setPasswordInfo(next);
    if (name === "newPassword") {
      setPasswordMessage({
        newPassword: value === "" ? null : passwordValidator(value),
        newPasswordConfirm: confirmPasswordCheck(
          value,
          next.newPasswordConfirm,
        ),
      });
      return;
    }
    if (name === "newPasswordConfirm") {
      setPasswordMessage((prev) => ({
        ...prev,
        newPasswordConfirm: confirmPasswordCheck(next.newPassword, value),
      }));
    }
  };

  const handlePasswordChange = async () => {
    const { currentPassword, newPassword, newPasswordConfirm } = passwordInfo;
    if (isPasswordChanging) return;
    if (
      !currentPassword.trim() ||
      !newPassword.trim() ||
      !newPasswordConfirm.trim()
    ) {
      alert("비밀번호를 모두 입력하세요.");
      return;
    }
    const newPwMsg = passwordValidator(newPassword);
    const confirmMsg = confirmPasswordCheck(newPassword, newPasswordConfirm);
    const hasError =
      newPwMsg?.error === true
        ? newPwMsg.error
        : Object.values(newPwMsg).some((item) => item?.error === true);
    if (hasError || confirmMsg?.error) {
      setPasswordMessage({
        newPassword: newPwMsg,
        newPasswordConfirm: confirmMsg,
      });
      alert("새 비밀번호 규정을 확인해주세요.");
      return;
    }
    setIsPasswordChanging(true);
    try {
      const result = await userFetchUpdateMyPassword({
        currentPassword,
        newPassword,
      });
      if (result.errors || !result.body) {
        alert(result.errors || "비밀번호를 변경하지 못했습니다.");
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

  const handleWithdraw = async () => {
    const reason = deleteReason.trim();
    if (isDelete) return;
    if (!reason) {
      alert("탈퇴 사유를 입력하세요.");
      return;
    }
    setIsDelete(true);
    try {
      const result = await userFetchWithdrawMyInfo(reason);
      if (result.errors || !result.body) {
        alert(result.errors || "회원 탈퇴에 실패했습니다.");
        return;
      }
      sessionStorage.removeItem("accessToken");
      alert("탈퇴가 완료됐습니다. 첫 화면으로 돌아갑니다.");
      navigate("/");
    } finally {
      setIsDelete(false);
    }
  };

  if (isForcePasswordChange) {
    return (
      <div className={styles.layout}>
        <div className={styles.modalOverlay}>
          <div className={styles.modalBox}>
            <h2>비밀번호 변경</h2>
            <div className={styles.infoChangeField}>
              <MessageInput
                id="currentPassword"
                label="현재 비밀번호"
                name="currentPassword"
                type="password"
                value={passwordInfo.currentPassword}
                onChange={handlePasswordInput}
                placeholder="현재 비밀번호를 입력하세요."
                disabled={isPasswordChanging}
              />
              <MessageInput
                id="newPassword"
                label="새 비밀번호"
                name="newPassword"
                type="password"
                value={passwordInfo.newPassword}
                onChange={handlePasswordInput}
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
                onChange={handlePasswordInput}
                message={passwordMessage.newPasswordConfirm}
                placeholder="새 비밀번호를 다시 입력하세요."
                disabled={isPasswordChanging}
              />
              <p className={styles.resultCount}>
                비밀번호 변경 후 다시 로그인해야 합니다.
              </p>
            </div>
            <div className={styles.modalFooter}>
              <button
                type="button"
                className="submit-btn"
                onClick={handlePasswordChange}
                disabled={isPasswordChanging}
              >
                변경
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.layout}>
      <div className={styles.header}>
        <div className={styles.infoGrid}>
          <div className={styles.infoItem}>
            <span className={styles.label}>아이디</span>
            <span className={styles.value}>{userInfo?.usrId || "-"}</span>
          </div>

          <div className={styles.infoItem}>
            <div className={styles.infoItemHeader}>
              <span className={styles.label}>회원명</span>
              <button
                className={styles.changeButton}
                onClick={() => openModal("name")}
              >
                변경
              </button>
            </div>
            <span className={styles.value}>{usrName || "-"}</span>
          </div>

          <div className={styles.infoItem}>
            <div className={styles.infoItemHeader}>
              <span className={styles.label}>회사명</span>
              <button
                className={styles.changeButton}
                onClick={() => openModal("company")}
              >
                변경
              </button>
            </div>
            <span className={styles.value}>{usrCompanyName || "-"}</span>
          </div>

          <div className={styles.infoItem}>
            <div className={styles.infoItemHeader}>
              <span className={styles.label}>이메일</span>
              <button
                className={styles.changeButton}
                onClick={() => openModal("email")}
              >
                변경
              </button>
            </div>
            <span className={styles.value}>{usrEmail || "-"}</span>
          </div>
        </div>
      </div>

      <div className={styles.divider} />

      <UserSkillList isEditing={true} ref={skillListRef} />

      <div className={styles.divider} />

      <div className={styles.passwordSection}>
        <span className={styles.label}>비밀번호</span>
        <button
          className={styles.inlineEditButton}
          onClick={() => openModal("password")}
        >
          비밀번호 변경
        </button>
      </div>

      <div className={styles.divider} />

      <div className={styles.buttonGroup}>
        <button className="cancel-btn" onClick={() => openModal("withdraw")}>
          탈퇴
        </button>
        <button className="cancel-btn" onClick={onCancel}>
          취소
        </button>
        <button className="ok-btn" onClick={handleSave}>
          저장
        </button>
      </div>

      {showModal === "name" && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalBox}>
            <h2>회원명 변경</h2>
            <div className={styles.infoItem} style={{ marginBottom: "8px" }}>
              <span className={styles.label}>현재 회원명</span>
              <span className={styles.value}>{usrName || "-"}</span>
            </div>
            <Input
              id="modalInputName"
              label="새 회원명"
              value={modalInputValue}
              onChange={(e) => setModalInputValue(e.target.value)}
              placeholder="새 회원명을 입력하세요."
            />
            <div className={styles.modalFooter}>
              <button className="cancel-btn" onClick={closeModal}>
                취소
              </button>
              <button className="ok-btn" onClick={handleInfoChange}>
                변경
              </button>
            </div>
          </div>
        </div>
      )}

      {showModal === "company" && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalBox}>
            <h2>회사명 변경</h2>
            <div className={styles.infoItem} style={{ marginBottom: "8px" }}>
              <span className={styles.label}>현재 회사명</span>
              <span className={styles.value}>{usrCompanyName || "-"}</span>
            </div>
            <Input
              id="modalInputCompany"
              label="새 회사명"
              value={modalInputValue}
              onChange={(e) => setModalInputValue(e.target.value)}
              placeholder="새 회사명을 입력하세요."
            />
            <div className={styles.modalFooter}>
              <button className="cancel-btn" onClick={closeModal}>
                취소
              </button>
              <button className="ok-btn" onClick={handleInfoChange}>
                변경
              </button>
            </div>
          </div>
        </div>
      )}

      {showModal === "email" && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalBox}>
            <h2>이메일 변경</h2>
            <div className={styles.infoItem} style={{ marginBottom: "8px" }}>
              <span className={styles.label}>현재 이메일</span>
              <span className={styles.value}>{usrEmail || "-"}</span>
            </div>
            <div className={styles.divider} style={{ margin: "12px 0" }} />
            <Input
              id="newEmail"
              label="새 이메일"
              type="email"
              inputRef={(el) => {
                emailFormRef.current.email = el;
              }}
              onChange={handleEmailInput}
              placeholder="새 이메일을 입력하세요."
            />
            <Input
              id="authenticateCode"
              label="인증번호"
              type="text"
              inputRef={(el) => {
                emailFormRef.current.authenticateCode = el;
              }}
              placeholder="인증번호를 입력하세요."
              disabled
              buttonText="인증번호 발송"
              onButtonClick={handleEmailAuthSend}
            />
            <div className={styles.modalFooter}>
              <button className="cancel-btn" onClick={closeModal}>
                취소
              </button>
              <button onClick={handleEmailAuthCheck}>인증 확인</button>
              <button className="ok-btn" onClick={handleEmailChange}>
                변경
              </button>
            </div>
          </div>
        </div>
      )}

      {showModal === "password" && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalBox}>
            <h2>비밀번호 변경</h2>
            <div className={styles.infoChangeField}>
              <MessageInput
                id="currentPassword"
                label="현재 비밀번호"
                name="currentPassword"
                type="password"
                value={passwordInfo.currentPassword}
                onChange={handlePasswordInput}
                placeholder="현재 비밀번호를 입력하세요."
                disabled={isPasswordChanging}
              />
              <MessageInput
                id="newPassword"
                label="새 비밀번호"
                name="newPassword"
                type="password"
                value={passwordInfo.newPassword}
                onChange={handlePasswordInput}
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
                onChange={handlePasswordInput}
                message={passwordMessage.newPasswordConfirm}
                placeholder="새 비밀번호를 다시 입력하세요."
                disabled={isPasswordChanging}
              />
              <p className={styles.resultCount}>
                비밀번호 변경 후 다시 로그인해야 합니다.
              </p>
            </div>
            <div className={styles.modalFooter}>
              <button
                className="cancel-btn"
                onClick={closeModal}
                disabled={isPasswordChanging}
              >
                취소
              </button>
              <button
                className="submit-btn"
                onClick={handlePasswordChange}
                disabled={isPasswordChanging}
              >
                변경
              </button>
            </div>
          </div>
        </div>
      )}

      {showModal === "withdraw" && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalBox}>
            <h2>사용자 계정 탈퇴</h2>
            <p className={styles.resultCount}>
              탈퇴는 되돌릴 수 없으며, 설문 참여 기록은 사라지지 않습니다. 탈퇴
              후 동일한 이메일, 아이디로 가입해도 이전 설문 참여 기록은 조회되지
              않습니다.
            </p>
            <textarea
              className={styles.modalTextarea}
              value={deleteReason}
              maxLength={100}
              onChange={(e) => setDeleteReason(e.target.value)}
              placeholder="탈퇴 사유를 입력하세요."
              disabled={isDelete}
            />
            <div className={styles.modalFooter}>
              <button
                className="cancel-btn"
                onClick={closeModal}
                disabled={isDelete}
              >
                취소
              </button>
              <button
                className="cancel-btn"
                onClick={handleWithdraw}
                disabled={isDelete}
              >
                탈퇴
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
