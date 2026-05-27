import { useEffect } from "react";
import styles from "../Inquiry/css/inquiry.module.css";
import { useDispatch, useSelector } from "react-redux";
import { faqThunks } from "../../toolkit/slices/faqSlice";
import { Input } from "../template/Input";

export const InquirySearch = ({
  searchOption,
  setSearchOption,
  envParentId,
  currentPage,
  setCurrentPage,
}) => {
  const dispatcher = useDispatch();
  const { categoryList } = useSelector((store) => store.faq);

  useEffect(() => {
    dispatcher(faqThunks.categoryList(envParentId));
    dispatcher(faqThunks.questionsList(searchOption, currentPage, 10));
  }, [currentPage]);

  const onSearchClickHandler = () => {
    setCurrentPage(1);

    dispatcher(faqThunks.questionsList(searchOption, 1, 10));
  };

  return (
    <form
      className={styles.inquirySearchBox}
      onSubmit={(e) => {
        e.preventDefault();
        onSearchClickHandler();
      }}
    >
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

      <select
        value={searchOption.qnaState}
        onChange={(e) =>
          setSearchOption({ ...searchOption, qnaState: e.target.value })
        }
      >
        <option value="">전체 상태</option>
        <option value="N">답변 대기</option>
        <option value="Y">답변 완료</option>
      </select>

      <Input
        value={searchOption.qnaTitle}
        onChange={(e) =>
          setSearchOption({ ...searchOption, qnaTitle: e.target.value })
        }
        placeholder="문의 제목 입력"
      />

      <Input
        value={searchOption.qnaName}
        onChange={(e) =>
          setSearchOption({ ...searchOption, qnaName: e.target.value })
        }
        placeholder="문의 등록자 입력"
      />

      <button className="ok-btn" type="submit">
        검색
      </button>
    </form>
  );
};
