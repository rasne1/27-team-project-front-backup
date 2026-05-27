import { Input } from "../../../../template/Input.jsx";

const InfoChange = ({
  title,
  label,
  currentValue,
  value,
  onChange,
  onClose,
  onChangeButtonClick,
}) => {
  return (
    <>
      <h2>{title}</h2>
      <div>
        <span>기존 {label}</span>
        <span>{currentValue}</span>
      </div>
      <div>
        <Input
          id={`change-${label}`}
          label={`새로운 ${label}`}
          type="text"
          value={value}
          onChange={onChange}
          placeholder={`변경할 ${label}을 입력하세요.`}
        />
      </div>
      <div>
        <button type="button" className="cancel-btn" onClick={onClose}>
          취소
        </button>
        <button
          type="button"
          className="submit-btn"
          onClick={onChangeButtonClick}>
          변경
        </button>
      </div>
    </>
  );
};

export default InfoChange;
