export const FaqSearch = ({ setKeyword }) => {
  return (
    <div>
      <input
        placeholder="제목을 입력 해주세요"
        onChange={(e) => setKeyword(e.target.value)}
      />
    </div>
  );
};
