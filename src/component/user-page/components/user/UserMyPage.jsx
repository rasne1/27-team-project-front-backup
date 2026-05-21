import { useEffect, useState } from "react";
import InfoChange from "./component/InfoChange";
import {
  userFetchMyInfo,
  userFetchUpdateMyInfo,
} from "../../../../https/user/userFetch";
const UserMyPage = () => {
  const [showPopup, setShowPopup] = useState();
  const [usrId, setUsrId] = useState();
  const [usrName, setUsrName] = useState("");
  const [usrCompanyName, setUsrCompanyName] = useState("");
  const [usrEmail, setUsrEmail] = useState();
  const [changeValue, setChangeValue] = useState("");
  const [isLoading, setIsLoading] = useState(true);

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
    return <div>불러오는 중...</div>;
  }

  const buttonClickHandler = (func) => {
    setChangeValue("");
    setShowPopup(func);
  };

  const closeButtonClickHandler = () => {
    setChangeValue("");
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
  // TODO: [72-1]해당 페이지 입장시 비밀번호 인증{PasswordCheck.jsx}
  // TODO: [72-3]5회 이상 틀리면 로그아웃 및 로그인 제한 30분

  return (
    <>
      <section>
        <div>
          {/* TODO: [74-1]아이디를 제외한 나머지 수정 가능 */}
          {/* TODO: [74-3]수정할 때마다 인증 토큰 새로 발급 */}
          <span>아이디</span>
          <span>{usrId || "-"}</span>

          <span>회원명</span>
          <span>{usrName || "-"}</span>
          <button
            type="button"
            onClick={() => {
              buttonClickHandler("name", usrName);
            }}>
            회원명 변경
          </button>
        </div>
        <div>
          <span>회사명</span>
          <span>{usrCompanyName || "-"}</span>
          <button
            type="button"
            onClick={() => {
              buttonClickHandler("company", usrCompanyName);
            }}>
            회사명 변경
          </button>

          {/* TODO: [74-2, 75-2]이메일 수정은 이메일 인증(인증번호/링크) 필요{EmailChange.jsx} */}
          {/* TODO: [74-2, 75-1]이메일 수정하면 로그아웃 -> 로그인 때 이메일 인증 완료했는지 확인 */}
          <span>이메일</span>
          <span>{usrEmail || "-"}</span>
          <button type="button">이메일 변경</button>
        </div>
      </section>
      <section>
        <div>
          {/* TODO: [73-3]비밀번호 변경하면 로그아웃 후 재로그인 */}
          <button type="button">비밀번호 변경</button>
          {/* TODO: [76-1]탈퇴 기능 */}
          {/* TODO: [76-2]설문 참여 정보는 제거되지 않고 이름, 아이디, 이메일만 제거됨을 고지 */}
          {/* TODO: [76-3]탈퇴 후 동일한 이메일, 아이디로 가입해도 설문 참여 정보 조회 불가 고지 */}
          {/* TODO: [76-4]탈퇴 사유 반드시 작성 */}
          {/* TODO: [76-4]탈퇴 완료 후 로그아웃 */}
          <button type="button">탈퇴</button>
        </div>
      </section>
      <section>
        <table>
          {/* TODO: [77-1]사용자 본인이 참여한 설문 조회 */}
          <thead>
            <tr>
              <th>순번</th>
              {/* TODO: [77-2]설문명 누르면 설문 내용과 응답 내용 조회 */}
              <th>설문명</th>
              <th>설문 기간(시작날짜-종료날짜)</th>
              {/* TODO: [78-1]설문 기간이 종료되지 않았으면 제출 철회 가능 */}
              {/* TODO: [78-2]제출 철회한 설문은 재응답 부락 */}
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
        {/* 참여 설문 테이블 */}
        {/* 참여 설문 조회 */}
        {/* 참여 설문 취소 */}
      </section>
      {showPopup === "name" && (
        <div>
          <InfoChange
            titile="회원명 변경"
            label="회원명"
            currentValue={usrName}
            value={changeValue}
            onChange={(event) => setChangeValue(event.target.value)}
            onClose={closeButtonClickHandler}
            onChangeButtonClick={changeButtonClickHandler}
          />
        </div>
      )}
      {showPopup === "company" && (
        <div>
          <InfoChange
            titile="회사명 변경"
            label="회사명"
            currentValue={usrCompanyName}
            value={changeValue}
            onChange={(event) => setChangeValue(event.target.value)}
            onClose={closeButtonClickHandler}
            onChangeButtonClick={changeButtonClickHandler}
          />
        </div>
      )}
      {showPopup === "delete" && (
        // TODO: 탈퇴 후 로그아웃
        <div>
          <div>
            <h2>사용자 계정 탈퇴</h2>
          </div>
          <div>
            <textarea
              maxLength={100}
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
            <button type="button" disabled={isLoading}>
              취소
            </button>
            <button type="button" disabled={isLoading}>
              탈퇴
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default UserMyPage;
