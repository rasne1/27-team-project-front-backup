export const FaqSearch = ({ keyword, setKeyword }) => {
  return (
    <div>
      <input
        value={keyword}
        placeholder="제목을 입력 해주세요"
        onChange={(e) => setKeyword(e.target.value)}
      />
    </div>
  );
};
