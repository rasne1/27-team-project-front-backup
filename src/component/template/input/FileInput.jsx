import style from "../css/input.module.css";
import { useEffect, useRef, useState } from "react";
import { isFunction, isString } from "../../../utils/typeCheckUtils.js";

export const FileInput = ({ label, id, ref, multiple = false, ...props }) => {
  const [fileList, setFileList] = useState([]);
  const localInputRef = useRef();

  useEffect(() => {
    if (!localInputRef.current) return;

    const dataTransfer = new DataTransfer();
    fileList.forEach((file) => dataTransfer.items.add(file));
    localInputRef.current.files = dataTransfer.files;
  }, [fileList]);

  const handleFileButtonClick = () => {
    if (localInputRef.current) {
      localInputRef.current.click();
    }
  };

  const fileRef = (el) => {
    if (!ref || isString(ref)) return;

    localInputRef.current = el;
    if (isFunction(ref)) {
      ref(el);
    } else if (ref && "current" in ref) {
      ref.current = el;
    }
  };

  const handleFileChange = (e) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const newFiles = Array.from(files);

    if (!multiple) {
      setFileList([newFiles[0]]);
    } else {
      setFileList((prev) => {
        const existingNames = new Set(prev.map((file) => file.name));
        const addFile = newFiles.filter(
          (file) => !existingNames.has(file.name),
        );
        return [...prev, ...addFile];
      });
    }

    e.target.value = "";
  };

  const handleRemoveFile = (indexToRemove) => {
    setFileList((prev) => prev.filter((_, index) => index !== indexToRemove));
  };

  return (
    <>
      <div className={style.labelarea}>
        <label htmlFor={id} className={style.label}>
          {label}
        </label>
      </div>
      <div className={style.inputarea}>
        <input
          id={id}
          type="file"
          ref={fileRef}
          onChange={handleFileChange}
          readOnly={true}
          multiple={multiple}
          style={{ display: "none" }}
          {...props}
        />
        <div className={style.fileGroup}>
          <button
            type="button"
            className={`file-btn ${style.fileBtn}`}
            onClick={handleFileButtonClick}
          >
            파일 추가
          </button>
          <div className={style.fileList}>
            {fileList.map((file, index) => (
              <div key={`${file.name}-${index}`} className={style.fileAdd}>
                <span>{file.name}</span>
                <button
                  type="button"
                  className={`cancel-btn ${style.fileCancelBtn}`}
                  onClick={() => handleRemoveFile(index)}
                >
                  x
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};
