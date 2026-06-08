import style from "../css/inquiryview.module.css";
import AnswerDetail from "./AnswerDetail";
import AnswerBox from "./AnswerBox";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useRef, useState, useCallback } from "react";
import { questionThunk } from "../../../toolkit/slices/questionSlice";
import { answerThunk } from "../../../toolkit/slices/answerSlice";

function AnswerMain() {
  const answerDispatcher = useDispatch();
  const { qnaId } = useParams();
  const navigate = useNavigate();

  const contentRef = useRef(null);
  const [ansFiles, setAnsFiles] = useState([]);
  const [isToggle, setToggle] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const detailData = useSelector((state) => state.question.questionDetail);
  const answerList = detailData ? detailData.answerList : [];

  useEffect(() => {
    answerDispatcher(questionThunk.detail(qnaId));
  }, [answerDispatcher, qnaId]);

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

  const topAnsId =
    answerList && answerList.length > 0
      ? answerList[answerList.length - 1].ansId
      : null;

  // 💡 [수정] 조건문보다 위쪽으로 배치하여 항상 동일한 순서로 호출되도록 보장합니다.
  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();
      if (isSubmitting) return;

      const content = contentRef.current?.value;
      if (!content) {
        alert("답변 내용을 입력해주세요.");
        return;
      }

      setIsSubmitting(true);
      try {
        const resultCheck = await answerDispatcher(
          answerThunk.write(qnaId, content, ansFiles, topAnsId),
        );

        if (resultCheck) {
          if (contentRef.current) contentRef.current.value = "";
          setAnsFiles([]);
          setToggle(false);
          alert("답변이 등록되었습니다.");
          if (detailData?.nowRole?.includes("USER")) {
            navigate(`/question/inq`);
          } else if (detailData?.nowRole?.includes("ADMIN")) {
            navigate(`/inq`);
          }
          answerDispatcher(questionThunk.detail(qnaId));
        }
      } catch (error) {
        console.error(error);
      } finally {
        setIsSubmitting(false);
      }
    },
    [
      isSubmitting,
      qnaId,
      ansFiles,
      topAnsId,
      answerDispatcher,
      detailData,
      navigate,
    ],
  );

  // 💡 [수정] 모든 훅 선언이 완벽히 끝난 지점(최하단)에 데이터 검증 예외 처리를 둡니다.
  if (!detailData) {
    return (
      <div className={style.viewWrap}>
        <div className={style.detailBox}>
          문의 상세 정보를 불러오는 중입니다...
        </div>
      </div>
    );
  }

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
                disabled={isSubmitting}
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
                          disabled={isSubmitting}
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
                      disabled={isSubmitting}
                    />
                  </label>
                  <div className={style.btnGroup}>
                    <button
                      type="submit"
                      className={style.btnSubmit}
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? "등록 중..." : "답변 등록"}
                    </button>
                  </div>
                </div>
              </div>
            </form>
          </div>
        )}

        {detailData?.qnaState === "Y" &&
          !isToggle &&
          detailData?.nowRole?.includes("USER") && (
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
                disabled={isSubmitting}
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
                          disabled={isSubmitting}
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
                      disabled={isSubmitting}
                    />
                  </label>
                  <div className={style.btnGroup}>
                    <button
                      type="button"
                      className={style.btnCancel}
                      onClick={() => setToggle(false)}
                      disabled={isSubmitting}
                    >
                      취소
                    </button>
                    <button
                      type="submit"
                      className={style.btnSubmit}
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? "등록 중..." : "재문의 등록"}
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
