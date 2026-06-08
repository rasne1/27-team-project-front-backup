import style from "../css/inquiry.module.css";

function UserInfo({ userInfo }) {
  if (!userInfo) {
    return <></>;
  }

  return (
    <div className={style.userInfoSection}>
      <h3 className={style.secTitle}>사용자 정보 확인</h3>
      <div className={style.uifCard}>
        <div className={style.uifCardTitle}>내 정보 확인</div>
        <div className={style.uifRow}>
          <span className={style.uifLabel}>등록자명</span>
          <span className={style.uifValue}>{userInfo.usrName}</span>
        </div>
        <div className={style.uifRow}>
          <span className={style.uifLabel}>소속회사</span>
          <span className={style.uifValue}>{userInfo.usrCompanyName}</span>
        </div>
        <div className={style.uifRow}>
          <span className={style.uifLabel}>이메일</span>
          <span className={style.uifValue}>{userInfo.usrEmail}</span>
        </div>
      </div>
    </div>
  );
}

export default UserInfo;
