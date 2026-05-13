const CompleteInfoBox = () => {
  return (
    <div className="complete-info-box">
      <div className="info-label-area">
        <div>설문 제목</div>
        <div>제출 일시</div>
        <div>응답 문항 수</div>
        <div>참여 상태</div>
      </div>

      <div className="info-value-area">
        <div>2026 서비스 만족도 조사</div>
        <div>2024-05-20 14:32</div>
        <div>5문항 (전체 5문항)</div>
        <div>
          <span className="complete-badge">응답 완료</span>
        </div>
      </div>
    </div>
  );
};
export default CompleteInfoBox;
