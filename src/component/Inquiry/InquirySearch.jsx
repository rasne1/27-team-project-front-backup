import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { faqThunks } from "../../toolkit/slices/faqSlice";

export const InquirySearch = () => {
  const dispatcher = useDispatch();
  const { categoryList } = useSelector((store) => store.faq);

  useEffect(() => {
    dispatcher(faqThunks.categoryList());
  }, []);

  const [searchOption, setSearchOption] = useState({
    envId: "",
    qnaState: "",
    qnaName: "",
  });

  return (
    <div className="inquiry-search-box">
      <select
        value={searchOption.envId}
        onChange={(e) =>
          setSearchOption({ ...searchOption, envId: e.target.value })
        }
      >
        <option value="">전체</option>

        {categoryList.map((category) => (
          <option key={category.envId} value={category.envId}>
            {category.envName}
          </option>
        ))}
      </select>

      <select value={searchOption.qnaState}>
        <option value="">전체 상태</option>
        <option value="N">답변 대기</option>
        <option value="Y">답변 완료</option>
      </select>

      <input value={searchOption.qnaName} placeholder="문의 제목 입력" />

      <input value={searchOption.usrId} placeholder="문의 등록자 입력" />

      <button>검색</button>
    </div>
  );
};
