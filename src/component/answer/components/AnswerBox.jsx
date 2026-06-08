import { downloadFile } from "../../../https/question/questionFetch";
import "../css/inquiryview.css";

export default function AnswerBox({ detailData, answerList }) {
  if (!detailData) {
    return <></>;
  }
  const formatBytes = (bytes) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB", "TB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  const validFiles =
    detailData.fileList?.filter((file) => file.fileId !== "NONE") || [];

  function AnswerItem({ answer }) {
    // 코드에서 usrRole 비교해서 className 지정할 생각
    const isAdminReply = answer.writeRole.includes("ADMIN");
    const answerFiles =
      answer.fileList?.filter((file) => file.fileId !== "NONE") || [];
    return (
      <div className="timeline-item">
        <div className="timeline-node"></div>

        <div className={`msg-box ${isAdminReply ? "admin" : ""}`}>
          <div className="msg-header">
            <div className="msg-info">
              <span className="msg-author">{answer.ansName}</span>
              <span className="msg-date">{answer.ansCreateDate}</span>
            </div>
          </div>
          <div className="msg-body">{answer.ansContent}</div>
          {answerFiles.length > 0 && (
            <div className="user-attached-box">
              <span className="file-section-title">
                첨부파일 ({answerFiles.length}개)
              </span>
              <ul className="file-download-list">
                {answerFiles.map((file) => (
                  <li key={file.fileId}>
                    <button
                      type="button"
                      className="file-download-link"
                      onClick={() => downloadFile(file.filePath, file.fileName)}
                    >
                      {file.fileName}{" "}
                      <span className="file-size-text">
                        ({formatBytes(file.fileSize)})
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="timeline">
      <div className="timeline-item">
        <div className="timeline-node"></div>
        <div className="msg-box">
          <div className="msg-info">
            <span className="msg-author">{detailData.qnaName}</span>
            <span className="msg-date">{detailData.qnaCreateDate}</span>
          </div>
          <div className="msg-body">{detailData.qnaContent}</div>
          {validFiles.length > 0 && (
            <div className="user-attached-box">
              <span className="file-section-title">
                첨부파일 ({validFiles.length}개)
              </span>
              <ul className="file-download-list">
                {validFiles.map((file) => (
                  <li key={file.fileId}>
                    <button
                      type="button"
                      className="file-download-link"
                      onClick={() => downloadFile(file.filePath, file.fileName)}
                    >
                      {file.fileName}{" "}
                      <span className="file-size-text">
                        ({formatBytes(file.fileSize)})
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {answerList.map((answer) => (
        <AnswerItem key={answer.ansId} answer={answer} />
      ))}
    </div>
  );
}
