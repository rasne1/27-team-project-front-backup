import { useEffect, useState } from "react";
import "../../faq/css/faq.css";
import { FaqSidebar } from "../FaqSidebar";
import { FaqSearch } from "../FaqSearch";
import { FaqList } from "../FaqList";
import { useDispatch } from "react-redux";
import { faqThunks } from "../../../toolkit/slices/faqSlice";

const FaqUserPage = () => {
  const [selectCategory, setSelectCategory] = useState(1);

  const dispatcher = useDispatch();

  useEffect(() => {
    dispatcher(faqThunks.refresh(selectCategory));
  }, [selectCategory]);

  return (
    <div className="faq-user-page">
      <FaqSidebar
        selectCategory={selectCategory}
        setSelectCategory={setSelectCategory}
      />

      <div className="faq-main">
        <FaqSearch />

        <FaqList />
      </div>
    </div>
  );
};

export default FaqUserPage;
