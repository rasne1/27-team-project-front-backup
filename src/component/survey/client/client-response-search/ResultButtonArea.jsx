const ResultButtonArea = ({ onListClick }) => {
  return (
    <div className="result-button-area">
      <button
        type="button"
        className="result-button list-button"
        onClick={onListClick}
      >
        목록으로
      </button>
    </div>
  );
};

export default ResultButtonArea;
