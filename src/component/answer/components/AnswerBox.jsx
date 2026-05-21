import "../css/inquiryview.css";

export default function AnswerBox({ detailData, answerList }) {
  if (!detailData) {
    return <></>;
  }

  function AnswerItem({ answer }) {
    const isAdminReply = answer.ansName.includes("관리자") || true;
    // 위 코드에서 usrRole 비교해서 className 지정할 생각

    return (
      <div className="timeline-item">
        <div className="timeline-node"></div>

        <div className={`msg-box ${isAdminReply ? "admin" : ""}`}>
          <div className="msg-header">
            <div className="msg-info">
              <span className="msg-author">{answer.ansName}</span>
              <span className="msg-date">{answer.ansCreateDate}</span>
            </div>

            <span
              className={`badge ${isAdminReply ? "badge-done" : "badge-wait"}`}
            >
              {isAdminReply ? "답변 완료" : "재문의 대기"}
            </span>
          </div>
          <div className="msg-body">{answer.ansContent}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="timeline">
      {/*  */}
      <div className="timeline-item">
        <div className="timeline-node"></div>
        {/* admin 삭제 */}
        <div className="msg-box">
          <div className="msg-info">
            <span className="msg-author">{detailData.qnaName}</span>
            <span className="msg-date">{detailData.qnaCreateDate}</span>
          </div>
          <div className="msg-body">{detailData.qnaContent}</div>
        </div>
      </div>

      {answerList.map((answer) => (
        <AnswerItem key={answer.ansId} answer={answer} />
      ))}
    </div>
  );
}
