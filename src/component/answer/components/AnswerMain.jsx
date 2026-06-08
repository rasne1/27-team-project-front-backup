import "../css/inquiryview.css";
import AnswerDetail from "./AnswerDetail";
import AnswerBox from "./AnswerBox";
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
      <div className="view-wrap">
        <div className="detail-box">문의 상세 정보를 불러오는 중입니다...</div>
      </div>
    );
  }

  let topAnsId = null;
  if (answerList && answerList.length > 0) {
    const lastAnswerId = answerList[answerList.length - 1];
    topAnsId = lastAnswerId.ansId;
  }

  const handleFileChange = (e) => {
    if (e.target.files) {
      setAnsFiles((prev) => [...prev, ...Array.from(e.target.files)]);
    }
  };

  const removeFile = (index) => {
    setAnsFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const formatBytes = (bytes) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB", "TB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const content = contentRef.current.value;

    if (!content) {
      alert("답변 내용을 입력해주세요.");
      return;
    }
    const resultCheck = await answerDispatcher(
      answerThunk.write(qnaId, content, ansFiles, topAnsId),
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
                {ansFiles.length > 0 && (
                  <ul className="view-file-list">
                    {ansFiles.map((file, index) => (
                      <li key={index} className="view-file-item">
                        <span className="view-file-name">{file.name}</span>
                        <span className="view-file-size">
                          ({formatBytes(file.size)})
                        </span>
                        <button
                          type="button"
                          onClick={() => removeFile(index)}
                          className="view-btn-del"
                        >
                          취소
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
                <div className="reply-action-row">
                  <label className="view-attach-label">
                    + 파일 첨부
                    <input
                      type="file"
                      style={{ display: "none" }}
                      multiple
                      onChange={handleFileChange}
                    />
                  </label>
                  <div className="btn-group">
                    <button type="submit" className="btn-submit">
                      답변 등록
                    </button>
                  </div>
                </div>
              </div>
            </form>
          </div>
        )}

        {detailData?.qnaState === "Y" &&
          !isToggle &&
          detailData?.nowRole.includes("USER") && (
            <div className="re-query-btn-row">
              <button
                type="button"
                className="btn-submit btn-large"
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
                {ansFiles.length > 0 && (
                  <ul className="view-file-list">
                    {ansFiles.map((file, index) => (
                      <li key={index} className="view-file-item">
                        <span className="view-file-name">{file.name}</span>
                        <span className="view-file-size">
                          ({formatBytes(file.size)})
                        </span>
                        <button
                          type="button"
                          onClick={() => removeFile(index)}
                          className="view-btn-del"
                        >
                          취소
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
                <div className="reply-action-row">
                  <label className="view-attach-label">
                    + 파일 첨부
                    <input
                      type="file"
                      style={{ display: "none" }}
                      multiple
                      onChange={handleFileChange}
                    />
                  </label>
                  <div className="btn-group">
                    <button
                      type="button"
                      className="btn-cancel"
                      onClick={() => setToggle(false)}
                    >
                      취소
                    </button>
                    <button type="submit" className="btn-submit">
                      재문의 등록
                    </button>
                  </div>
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
