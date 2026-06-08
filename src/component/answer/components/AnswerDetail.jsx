import { useSelector } from "react-redux";
import style from "../css/inquiryview.module.css";

export default function AnswerDetail() {
  const detailData = useSelector((state) => state.question.questionDetail);

  if (!detailData) {
    return <></>;
  }

  return (
    <div className={style.detailBox}>
      <div className={style.detailGrid}>
        <div className={style.detailRow}>
          <span className={style.detailLabel}>문의 등록자</span>{" "}
          {detailData.qnaName}
        </div>
        <div className={style.detailRow}>
          <span className={style.detailLabel}>회사명</span>{" "}
          {detailData.qnaCompany}
        </div>
        <div className={style.detailRow}>
          <span className={style.detailLabel}>등록일</span>{" "}
          {detailData.qnaCreateDate}
        </div>
        <div className={style.detailRow}>
          <span className={style.detailLabel}>답변 횟수</span>{" "}
          {detailData.answerCount}회
        </div>
      </div>

      <div className={style.badgeWrapper}>
        <span
          className={`${style.badge} ${detailData.qnaState === "N" ? style.badgeWait : style.badgeDone}`}
        >
          {detailData.qnaState === "N" ? "답변 대기" : "답변 완료"}
        </span>
      </div>
    </div>
  );
}
