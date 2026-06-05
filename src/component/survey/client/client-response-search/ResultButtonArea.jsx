const ResultButtonArea = ({ onListClick, onPrintClick }) => {
  return (
    <div className="result-button-area">
      <button
        type="button"
        className="result-button list-button"
        onClick={onListClick}
      >
        목록으로
      </button>

      <button
        type="button"
        className="result-button print-button"
        onClick={onPrintClick}
      >
        인쇄
      </button>
    </div>
  );
};

export default ResultButtonArea;
