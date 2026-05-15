import "../css/inquiryview.css";
import AnswerDetail from "./AnswerDetail";
import AnswerBox from "./AnswerBox";
import FileUpload from "../../questions/components/FileUpload";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { useEffect } from "react";
import { questionThunk } from "../../../toolkit/slices/questionSlice";

function AnswerMain() {
  const answerDispatcher = useDispatch();
  const { qnaId } = useParams();

  useEffect(() => {
    const questionId = qnaId;

    answerDispatcher(questionThunk.detail(questionId));
  }, [answerDispatcher, qnaId]);

  const detailData = useSelector((state) => state.question.questionDetail);

  if (!detailData) {
    return (
      <div className="detail-box">문의 상세 정보를 불러오는 중입니다...</div>
    );
  }
  console.log("AnswerMain - detailData:", detailData);
  console.log(detailData?.qnaState);
  return (
    <div className="view-wrap">
      <div className="view-box">
        <h2 className="main-title">문의 답변 조회</h2>
        <AnswerDetail />
        <AnswerBox />
        {detailData && detailData?.qnaState === "N" ? (
          <form className="reply-box">
            <textarea
              className="reply-textarea"
              placeholder="답변 내용을 입력해주세요"
              rows="4"
            />
            <div className="reply-footer">
              <FileUpload files={[]} setFiles={null} mode="button" />
              <button type="submit" className="btn-submit ml-2">
                답변 등록
              </button>
            </div>
          </form>
        ) : (
          <></>
        )}
      </div>
    </div>
  );
}

export default AnswerMain;
