const WarningBox = () => {
  return (
    <div className="warning-box">
      <span className="warning-icon">⚠</span>
      <span>
        응답 취소 시 기존 응답 내용이 모두 제거되며 재응답은 불가능합니다.
      </span>
    </div>
  );
};
export default WarningBox;
