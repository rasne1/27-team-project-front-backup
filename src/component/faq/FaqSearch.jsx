import { Input } from "../template/Input";

export const FaqSearch = ({ keyword, setKeyword }) => {
  return (
    <div>
      <Input
        value={keyword}
        placeholder="제목을 입력 해주세요"
        onChange={(e) => setKeyword(e.target.value)}
      />
    </div>
  );
};
