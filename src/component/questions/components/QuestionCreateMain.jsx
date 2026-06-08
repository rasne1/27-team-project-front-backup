import { useEffect, useRef, useState, useCallback } from "react";
import UserInfo from "./UserInfo";
import { useDispatch, useSelector } from "react-redux";
import style from "../css/inquiry.module.css";
import { questionThunk } from "../../../toolkit/slices/questionSlice";
import { useNavigate } from "react-router-dom";

function QuestionCreateMain() {
  const titleRef = useRef();
  const contentRef = useRef();
  const envIdRef = useRef();
  const navigate = useNavigate();
  const questionDispatcher = useDispatch();
  const token = sessionStorage.getItem("accessToken");

  const [files, setFiles] = useState([]);
  const [isDragActive, setIsDragActive] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    questionDispatcher(questionThunk.userInfo());
    questionDispatcher(questionThunk.envList());
  }, [questionDispatcher, token]);

  const questionUserInfo = useSelector(
    (state) => state.question.questionUserInfo,
  );
  const envList = useSelector((state) => state.question.envList);

  const formatBytes = (bytes) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB", "TB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  const handleFileChange = (newFiles) => {
    const selectedFiles = Array.from(newFiles);
    setFiles((prev) => [...prev, ...selectedFiles]);
  };

  const removeFile = (index) => {
    setFiles((prev) => prev.filter((file, i) => i !== index));
  };

  const onDragEnter = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(true);
  };

  const onDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);
  };

  const onDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFileChange(e.dataTransfer.files);
    }
  };

  const cancelSubmit = useCallback(() => {
    if (isSubmitting) return;
    titleRef.current.value = "";
    contentRef.current.value = "";
    envIdRef.current.value = "";
    setFiles([]);
    alert("취소되었습니다.");
    navigate(`/question/inq`);
  }, [isSubmitting, navigate]);

  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();
      if (isSubmitting) return;

      setIsSubmitting(true);
      try {
        const isSuccess = await questionDispatcher(
          questionThunk.write(
            titleRef.current.value,
            contentRef.current.value,
            envIdRef.current.value,
            questionUserInfo.usrName,
            questionUserInfo.usrCompanyName,
            questionUserInfo.usrPkId,
            files,
          ),
        );

        if (isSuccess) {
          titleRef.current.value = "";
          contentRef.current.value = "";
          envIdRef.current.value = "";
          setFiles([]);
          alert("문의가 등록되었습니다.");
          navigate(`/question/inq`);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setIsSubmitting(false);
      }
    },
    [isSubmitting, questionDispatcher, questionUserInfo, files, navigate],
  );

  return (
    <div className={style.inquiryWrap}>
      <div className={style.inquiryBox}>
        <h2 className={style.mainTitle}>문의등록</h2>
        <form onSubmit={handleSubmit}>
          <UserInfo userInfo={questionUserInfo} />
          <h3 className={style.secTitle}>문의 내용 입력</h3>
          <div className={style.formGroup}>
            <label className={style.formLabel}>질문 분야</label>
            <select
              name="category"
              ref={envIdRef}
              className={style.formSelect}
              defaultValue=""
              disabled={isSubmitting}
            >
              <option value="" disabled style={{ color: "#9ca3af" }}>
                질문 분야를 선택해주세요
              </option>
              {envList?.map((env) => (
                <option key={env.envId} value={env.envId}>
                  {env.envName}
                </option>
              ))}
            </select>
          </div>
          <div className={style.formGroup}>
            <label className={style.formLabel}>제목</label>
            <input
              type="text"
              name="title"
              ref={titleRef}
              placeholder="문의 제목을 입력해주세요"
              className={style.formInput}
              disabled={isSubmitting}
            />
          </div>
          <div className={style.formGroup}>
            <label className={style.formLabel}>내용</label>
            <textarea
              name="content"
              ref={contentRef}
              placeholder="문의 내용을 입력해주세요"
              className={style.formTextarea}
              rows={5}
              disabled={isSubmitting}
            />
          </div>
          <div className={style.fileArea}>
            <label
              className={`${style.dropZone} ${isDragActive ? style.active : ""}`}
              onDragEnter={onDragEnter}
              onDragOver={onDragEnter}
              onDragLeave={onDragLeave}
              onDrop={onDrop}
            >
              <span className={style.dropTxt}>
                {isSubmitting
                  ? "등록 중입니다..."
                  : "파일을 드래그하거나 클릭하여 업로드하세요."}
              </span>
              <input
                type="file"
                style={{ display: "none" }}
                multiple
                onChange={(e) => handleFileChange(e.target.files)}
                disabled={isSubmitting}
              />
            </label>
            {files.length > 0 && (
              <ul className={style.fileList}>
                {files.map((file, index) => (
                  <li key={index} className={style.fileItem}>
                    <span className={style.fileName}>{file.name}</span>
                    <span className={style.fileSize}>
                      ({formatBytes(file.size)})
                    </span>
                    <button
                      type="button"
                      onClick={() => removeFile(index)}
                      className={style.btnDel}
                      disabled={isSubmitting}
                    >
                      (취소)
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className={style.btnArea}>
            <button
              type="button"
              onClick={cancelSubmit}
              className={`${style.btn} ${style.btnCancel}`}
              disabled={isSubmitting}
            >
              취소
            </button>
            <button
              type="submit"
              className={`${style.btn} ${style.btnSubmit}`}
              disabled={isSubmitting}
            >
              {isSubmitting ? "등록 중..." : "문의 등록"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default QuestionCreateMain;
