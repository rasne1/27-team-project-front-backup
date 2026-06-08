import { useEffect, useRef, useState } from "react";
import UserInfo from "./UserInfo";
import { useDispatch, useSelector } from "react-redux";
import "../css/inquiry.css";
import { questionThunk } from "../../../toolkit/slices/questionSlice";
import { useNavigate } from "react-router-dom";

function QuestionCreateMain() {
  const titleRef = useRef();
  const contentRef = useRef();
  const envIdRef = useRef();
  const navigate = useNavigate();
  const questionDispatcher = useDispatch();
  const token = sessionStorage.getItem("accessToken");

  useEffect(() => {
    questionDispatcher(questionThunk.userInfo());
    questionDispatcher(questionThunk.envList());
  }, [questionDispatcher, token]);

  const questionUserInfo = useSelector(
    (state) => state.question.questionUserInfo,
  );
  const envList = useSelector((state) => state.question.envList);
  const [files, setFiles] = useState([]);
  const [isDragActive, setIsDragActive] = useState(false);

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

  const cancelSubmit = () => {
    titleRef.current.value = "";
    contentRef.current.value = "";
    envIdRef.current.value = "";
    setFiles([]);
    alert("취소되었습니다.");
    navigate(`/question/inq`);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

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
  };

  return (
    <div className="inquiry-wrap">
      <div className="inquiry-box">
        <h2 className="main-title">문의등록</h2>
        <form onSubmit={handleSubmit}>
          <UserInfo userInfo={questionUserInfo} />
          <h3 className="sec-title">문의 내용 입력</h3>
          <div className="form-group">
            <label className="form-label">질문 분야</label>
            <select
              name="category"
              ref={envIdRef}
              className="form-select"
              defaultValue=""
            >
              <option value="" disabled>
                질문 분야를 선택해주세요
              </option>
              {envList?.map((env) => (
                <option key={env.envId} value={env.envId}>
                  {env.envName}
                </option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">제목</label>
            <input
              type="text"
              name="title"
              ref={titleRef}
              placeholder="문의 제목을 입력해주세요"
              className="form-input"
            />
          </div>
          <div className="form-group">
            <label className="form-label">내용</label>
            <textarea
              name="content"
              ref={contentRef}
              placeholder="문의 내용을 입력해주세요"
              className="form-textarea"
              rows={5}
            />
          </div>
          <div className="file-area">
            <label
              className={`drop-zone ${isDragActive ? "active" : ""}`}
              onDragEnter={onDragEnter}
              onDragOver={onDragEnter}
              onDragLeave={onDragLeave}
              onDrop={onDrop}
            >
              <span className="drop-txt">
                파일을 드래그하거나 클릭하여 업로드하세요.
              </span>
              <input
                type="file"
                style={{ display: "none" }}
                multiple
                onChange={(e) => handleFileChange(e.target.files)}
              />
            </label>
            {files.length > 0 && (
              <ul className="file-list">
                {files.map((file, index) => (
                  <li key={index} className="file-item">
                    <span className="file-name">{file.name}</span>
                    <span className="file-size">
                      ({formatBytes(file.size)})
                    </span>
                    <button
                      type="button"
                      onClick={() => removeFile(index)}
                      className="btn-del"
                    >
                      (취소)
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className="btn-area">
            <button
              type="button"
              onClick={cancelSubmit}
              className="btn btn-cancel"
            >
              취소
            </button>
            <button type="submit" className="btn btn-submit">
              문의 등록
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default QuestionCreateMain;
