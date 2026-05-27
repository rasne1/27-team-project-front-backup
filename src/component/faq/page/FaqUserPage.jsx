import { useEffect, useState } from "react";
import styles from "../../faq/css/Faq.module.css";

import { FaqSidebar } from "../FaqSidebar";
import { FaqSearch } from "../FaqSearch";
import { FaqList } from "../FaqList";

import { useDispatch } from "react-redux";
import { faqThunks } from "../../../toolkit/slices/faqSlice";

const FaqUserPage = () => {
  const [selectCategory, setSelectCategory] = useState("040100");

  const [keyword, setKeyword] = useState("");

  const dispatcher = useDispatch();

  useEffect(() => {
    dispatcher(faqThunks.refresh(selectCategory, 1, 10));
  }, [selectCategory]);

  return (
    <div className={styles.faqUserPage}>
      <FaqSidebar
        selectCategory={selectCategory}
        setSelectCategory={setSelectCategory}
        setKeyword={setKeyword}
      />

      <div className={styles.faqMain}>
        <div>전체 검색</div>
        <FaqSearch keyword={keyword} setKeyword={setKeyword} />

        <FaqList keyword={keyword} selectCategory={selectCategory} />
      </div>
    </div>
  );
};

export default FaqUserPage;
