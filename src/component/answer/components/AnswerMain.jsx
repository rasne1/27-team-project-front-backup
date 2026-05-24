import "../css/inquiryview.css";
import AnswerDetail from "./AnswerDetail";
import AnswerBox from "./AnswerBox";
import FileUpload from "./FileUpload";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { questionThunk } from "../../../toolkit/slices/questionSlice";
import { answerThunk } from "../../../toolkit/slices/answerSlice";

function AnswerMain() {
  const answerDispatcher = useDispatch();
  const { qnaId } = useParams();

  const contentRef = useRef(null);
  const [ansFiles, setAnsFiles] = useState([]);

  const detailData = useSelector((state) => state.question.questionDetail);
  const answerList = detailData ? detailData.answerList : [];

  useEffect(() => {
    const questionId = qnaId;

    answerDispatcher(questionThunk.detail(questionId));
  }, [answerDispatcher, qnaId]);

  if (!detailData) {
    return (
      <div className="detail-box">문의 상세 정보를 불러오는 중입니다...</div>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    // 답변 등록 로직 구현
    const content = contentRef.current.value;

    if (!content) {
      alert("답변 내용을 입력해주세요.");
      return;
    }
    const resultCheck = await answerDispatcher(
      answerThunk.write(qnaId, content, ansFiles), // qnaId는 URL에서 가져온 질문 ID
    );

    if (resultCheck) {
      contentRef.current.value = "";
      setAnsFiles([]);
      alert("답변이 등록되었습니다.");

      answerDispatcher(questionThunk.detail(qnaId));
    }
  };

  console.log("AnswerMain - detailData:", detailData);
  console.log(detailData?.qnaState);
  return (
    <div className="view-wrap">
      <div className="view-box">
        <h2 className="main-title">문의 답변 조회</h2>
        <AnswerDetail />
        <AnswerBox detailData={detailData} answerList={answerList} />
        {detailData && detailData?.qnaState === "N" ? (
          <form className="reply-box" onSubmit={handleSubmit}>
            <textarea
              className="reply-textarea"
              placeholder="답변 내용을 입력해주세요"
              rows="4"
              ref={contentRef}
            />
            <div className="reply-footer">
              <FileUpload files={ansFiles} setFiles={setAnsFiles} />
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
