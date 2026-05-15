import { useSelector } from "react-redux";
import "../css/inquiryview.css";

export default function AnswerBox() {
  const detailData = useSelector((state) => state.question.questionDetail);

  if (!detailData) {
    return <></>;
  }

  return (
    <div className="timeline">
      <div className="timeline-item">
        <div className="timeline-node"></div>
        <div className="msg-box admin">
          <div className="msg-header">
            <div className="msg-info">
              <span className="msg-author">{detailData.qnaName}</span>
              <span className="msg-date">{detailData.qnaCreateDate}</span>
            </div>
          </div>
          <div className="msg-body">{detailData.qnaContent}</div>
        </div>
      </div>
      {/*messages.map((msg) => (
        <div key={msg.id} className="timeline-item">
          <div className="timeline-node"></div>

          <div className={`msg-box ${msg.isAdmin ? "admin" : ""}`}>
            <div className="msg-header">
              <div className="msg-info">
                <span className="msg-author">{msg.author}</span>
                <span className="msg-date">{msg.date}</span>
              </div>

              {msg.badge && (
                <span
                  className={`badge ${msg.badge === "답변 완료" ? "badge-done" : "badge-wait"}`}
                >
                  {msg.badge}
                </span>
              )}
            </div>
            <div className="msg-body">{msg.content}</div>
          </div>
        </div>
      ))*/}
    </div>
  );
}
