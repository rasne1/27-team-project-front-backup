import { useSelector } from "react-redux";
import "../css/inquiryview.css";

export default function AnswerDetail() {
  const detailData = useSelector((state) => state.question.questionDetail);

  if (!detailData) {
    return <></>;
  }

  return (
    <div className="detail-box">
      <div className="detail-grid">
        <div className="detail-row">
          <span className="detail-label">문의 등록자</span> {detailData.qnaName}
        </div>
        <div className="detail-row">
          <span className="detail-label">회사명</span> {detailData.qnaCompany}
        </div>
        <div className="detail-row">
          <span className="detail-label">등록일</span>{" "}
          {detailData.qnaCreateDate}
        </div>
        <div className="detail-row">
          <span className="detail-label">답변 횟수</span>{" "}
          {detailData.answerCount}회
        </div>
      </div>

      <div>
        <span
          className={`badge ${detailData.qnaState === "N" ? "badge-wait" : "badge-done"}`}
        >
          {detailData.qnaState === "N" ? "답변 대기" : "답변 완료"}
        </span>
      </div>
    </div>
  );
}
