import "../css/inquiry.css";

function UserInfo({ userInfo }) {
  if (!userInfo) {
    return <></>;
  }

  return (
    <div className="user-info">
      <h3 className="sec-title">사용자 정보 확인</h3>
      <div className="uif-card">
        <div className="uif-card-title">내 정보 확인</div>
        <div className="uif-row">
          <span className="uif-label">등록자명</span>
          <span className="uif-value">{userInfo.usrName}</span>
        </div>
        <div className="uif-row">
          <span className="uif-label">소속회사</span>
          <span className="uif-value">{userInfo.usrCompanyName}</span>
        </div>
        <div className="uif-row">
          <span className="uif-label">이메일</span>
          <span className="uif-value">{userInfo.usrEmail}</span>
        </div>
      </div>
    </div>
  );
}

export default UserInfo;
