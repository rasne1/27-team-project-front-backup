import "../../questions/css/inquiry.css";

function FileUpload({ files = [], setFiles }) {
  const handleFileChange = (event) => {
    const selectedFiles = Array.from(event.target.files);
    setFiles((prev) => [...prev, ...selectedFiles]);
  };

  const removeFile = (index) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const formatBytes = (bytes) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB", "TB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  return (
    <div className="btn-file-area">
      {/* 첨부된 파일 리스트 가로 출력 */}
      <ul className="attach-list">
        {files.map((file, index) => (
          <li key={index} className="attach-item">
            <span>
              {file.name}
              <small>({formatBytes(file.size)})</small>
            </span>
            <button
              type="button"
              onClick={() => removeFile(index)}
              className="btn-del"
            >
              ✕
            </button>
          </li>
        ))}
      </ul>

      <label className="btn-attach">
        + 파일 첨부
        <input
          type="file"
          style={{ display: "none" }}
          multiple
          onChange={handleFileChange}
        />
      </label>
    </div>
  );
}

export default FileUpload;
