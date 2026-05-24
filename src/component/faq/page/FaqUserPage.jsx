import { useEffect, useState } from "react";
import styles from "../../faq/css/Faq.module.css";

import { FaqSidebar } from "../FaqSidebar";
import { FaqSearch } from "../FaqSearch";
import { FaqList } from "../FaqList";

import { useDispatch } from "react-redux";
import { faqThunks } from "../../../toolkit/slices/faqSlice";

const FaqUserPage = () => {
  const [selectCategory, setSelectCategory] = useState(1);

  const [keyword, setKeyword] = useState("");

  const dispatcher = useDispatch();

  useEffect(() => {
    dispatcher(faqThunks.refresh(selectCategory));
  }, [selectCategory]);

  return (
    <div className={styles.faqUserPage}>
      <FaqSidebar
        selectCategory={selectCategory}
        setSelectCategory={setSelectCategory}
      />

      <div className={styles.faqMain}>
        <FaqSearch setKeyword={setKeyword} />

        <FaqList keyword={keyword} />
      </div>
    </div>
  );
};

export default FaqUserPage;
