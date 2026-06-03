import "../css/inquiryview.css";
import AnswerDetail from "./AnswerDetail";
import AnswerBox from "./AnswerBox";
import FileUpload from "./FileUpload";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { questionThunk } from "../../../toolkit/slices/questionSlice";
import { answerThunk } from "../../../toolkit/slices/answerSlice";

function AnswerMain() {
  const answerDispatcher = useDispatch();
  const { qnaId } = useParams();

  const contentRef = useRef(null);
  const [ansFiles, setAnsFiles] = useState([]);
  const navigate = useNavigate();

  const detailData = useSelector((state) => state.question.questionDetail);
  const answerList = detailData ? detailData.answerList : [];

  const [isToggle, setToggle] = useState(false);

  useEffect(() => {
    const questionId = qnaId;

    answerDispatcher(questionThunk.detail(questionId));
  }, [answerDispatcher, qnaId]);

  if (!detailData) {
    return (
      <div className="detail-box">문의 상세 정보를 불러오는 중입니다...</div>
    );
  }
  let topAnsId = null;
  if (answerList && answerList.length > 0) {
    const lastAnswerId = answerList[answerList.length - 1];
    topAnsId = lastAnswerId.ansId;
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
      answerThunk.write(qnaId, content, ansFiles, topAnsId), // qnaId는 URL에서 가져온 질문 ID
    );

    if (resultCheck) {
      contentRef.current.value = "";
      setAnsFiles([]);

      setToggle(false);
      alert("답변이 등록되었습니다.");
      if (detailData.nowRole.includes("USER")) {
        navigate(`/question/inq`);
      } else if (detailData.nowRole.includes("ADMIN")) {
        navigate(`/inq`);
      }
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
        {detailData?.qnaState === "N" && (
          <div className="reply-area">
            <div className="reply-title">답변 작성</div>
            <form className="reply-box" onSubmit={handleSubmit}>
              <textarea
                className="reply-textarea"
                placeholder="답변 내용을 입력해주세요"
                rows="4"
                ref={contentRef}
              />
              <div className="reply-footer">
                <FileUpload files={ansFiles} setFiles={setAnsFiles} />
                {/* CSS의 btn-group을 사용하여 버튼을 우측 정렬 */}
                <div className="btn-group">
                  <button type="submit" className="btn-submit">
                    답변 등록
                  </button>
                </div>
              </div>
            </form>
          </div>
        )}

        {detailData?.qnaState === "Y" &&
          !isToggle &&
          detailData?.nowRole.includes("USER") && (
            <div
              className="reply-area"
              style={{ textAlign: "center", padding: "1.5rem 0" }}
            >
              <button
                type="button"
                className="btn-submit"
                style={{ padding: "0 1.5rem", height: "45px" }}
                onClick={() => setToggle(true)}
              >
                재문의
              </button>
            </div>
          )}

        {detailData?.qnaState === "Y" && isToggle && (
          <div className="reply-area">
            <form className="reply-box" onSubmit={handleSubmit}>
              <textarea
                className="reply-textarea"
                placeholder="추가 문의 내용을 상세하게 적어주세요."
                rows="4"
                ref={contentRef}
              />
              <div className="reply-footer">
                <FileUpload files={ansFiles} setFiles={setAnsFiles} />
                <div className="btn-group">
                  <button
                    type="button"
                    className="btn-submit"
                    style={{ backgroundColor: "#6b7280" }}
                    onClick={() => setToggle(false)}
                  >
                    취소
                  </button>
                  <button type="submit" className="btn-submit">
                    재문의 등록
                  </button>
                </div>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
export default AnswerMain;
