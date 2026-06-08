import style from "../css/inquiryview.module.css";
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
      <div className={style.viewWrap}>
        <div className={style.detailBox}>
          문의 상세 정보를 불러오는 중입니다...
        </div>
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
    <div className={style.viewWrap}>
      <div className={style.viewBox}>
        <h2 className={style.mainTitle}>문의 답변 조회</h2>
        <AnswerDetail />
        <AnswerBox detailData={detailData} answerList={answerList} />

        {detailData?.qnaState === "N" && (
          <div className={style.replyArea}>
            <div className={style.replyTitle}>답변 작성</div>
            <form className={style.replyBox} onSubmit={handleSubmit}>
              <textarea
                className={style.replyTextarea}
                placeholder="답변 내용을 입력해주세요"
                rows="4"
                ref={contentRef}
              />
              <div className={style.replyFooter}>
                {ansFiles.length > 0 && (
                  <ul className={style.viewFileList}>
                    {ansFiles.map((file, index) => (
                      <li key={index} className={style.viewFileItem}>
                        <span className={style.viewFileName}>{file.name}</span>
                        <span className={style.viewFileSize}>
                          ({formatBytes(file.size)})
                        </span>
                        <button
                          type="button"
                          onClick={() => removeFile(index)}
                          className={style.viewBtnDel}
                        >
                          취소
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
                <div className={style.replyActionRow}>
                  <label className={style.viewAttachLabel}>
                    + 파일 첨부
                    <input
                      type="file"
                      style={{ display: "none" }}
                      multiple
                      onChange={handleFileChange}
                    />
                  </label>
                  <div className={style.btnGroup}>
                    <button type="submit" className={style.btnSubmit}>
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
            <div className={style.reQueryBtnRow}>
              <button
                type="button"
                className={`${style.btnSubmit} ${style.btnLarge}`}
                onClick={() => setToggle(true)}
              >
                재문의
              </button>
            </div>
          )}

        {detailData?.qnaState === "Y" && isToggle && (
          <div className={style.replyArea}>
            <form className={style.replyBox} onSubmit={handleSubmit}>
              <textarea
                className={style.replyTextarea}
                placeholder="추가 문의 내용을 상세하게 적어주세요."
                rows="4"
                ref={contentRef}
              />
              <div className={style.replyFooter}>
                {ansFiles.length > 0 && (
                  <ul className={style.viewFileList}>
                    {ansFiles.map((file, index) => (
                      <li key={index} className={style.viewFileItem}>
                        <span className={style.viewFileName}>{file.name}</span>
                        <span className={style.viewFileSize}>
                          ({formatBytes(file.size)})
                        </span>
                        <button
                          type="button"
                          onClick={() => removeFile(index)}
                          className={style.viewBtnDel}
                        >
                          취소
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
                <div className={style.replyActionRow}>
                  <label className={style.viewAttachLabel}>
                    + 파일 첨부
                    <input
                      type="file"
                      style={{ display: "none" }}
                      multiple
                      onChange={handleFileChange}
                    />
                  </label>
                  <div className={style.btnGroup}>
                    <button
                      type="button"
                      className={style.btnCancel}
                      onClick={() => setToggle(false)}
                    >
                      취소
                    </button>
                    <button type="submit" className={style.btnSubmit}>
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
