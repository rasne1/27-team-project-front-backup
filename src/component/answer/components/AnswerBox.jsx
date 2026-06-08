import { downloadFile } from "../../../https/question/questionFetch";
import style from "../css/inquiryview.module.css";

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
    const isAdminReply = answer.writeRole.includes("ADMIN");
    const answerFiles =
      answer.fileList?.filter((file) => file.fileId !== "NONE") || [];
    return (
      <div className={style.timelineItem}>
        <div className={style.timelineNode}></div>

        <div className={`${style.msgBox} ${isAdminReply ? style.admin : ""}`}>
          <div className={style.msgHeader}>
            <div className={style.msgInfo}>
              <span className={style.msgAuthor}>{answer.ansName}</span>
              <span className={style.msgDate}>{answer.ansCreateDate}</span>
            </div>
          </div>
          <div className={style.msgBody}>{answer.ansContent}</div>
          {answerFiles.length > 0 && (
            <div className={style.userAttachedBox}>
              <span className={style.fileSectionTitle}>
                첨부파일 ({answerFiles.length}개)
              </span>
              <ul className={style.fileDownloadList}>
                {answerFiles.map((file) => (
                  <li key={file.fileId}>
                    <button
                      type="button"
                      className={`${style.fileDownloadLink} ${style.btnDownloadItem}`}
                      onClick={() => downloadFile(file.filePath, file.fileName)}
                    >
                      {file.fileName}{" "}
                      <span className={style.fileSizeText}>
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
    <div className={style.timeline}>
      <div className={style.timelineItem}>
        <div className={style.timelineNode}></div>
        <div className={style.msgBox}>
          <div className={style.msgInfo}>
            <span className={style.msgAuthor}>{detailData.qnaName}</span>
            <span className={style.msgDate}>{detailData.qnaCreateDate}</span>
          </div>
          <div className={style.msgBody}>{detailData.qnaContent}</div>
          {validFiles.length > 0 && (
            <div className={style.userAttachedBox}>
              <span className={style.fileSectionTitle}>
                첨부파일 ({validFiles.length}개)
              </span>
              <ul className={style.fileDownloadList}>
                {validFiles.map((file) => (
                  <li key={file.fileId}>
                    <button
                      type="button"
                      className={`${style.fileDownloadLink} ${style.btnDownloadItem}`}
                      onClick={() => downloadFile(file.filePath, file.fileName)}
                    >
                      {file.fileName}{" "}
                      <span className={style.fileSizeText}>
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
