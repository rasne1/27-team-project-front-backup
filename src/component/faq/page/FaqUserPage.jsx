import { useState } from "react";
import "../../template/css/faqUser.css";
import { FaqList } from "../faqList";
import { FaqSearch } from "../FaqSearch";
import { FaqSidebar } from "../faqSidebar";

const FaqUserPage = () => {
  const [selectCategory, setSelectCategory] = useState("로그인 관련");

  return (
    <div className="faq-user-page">
      <div className="faq-sidebar">
        <FaqSidebar
          selectCategory={selectCategory}
          setSelectCategory={setSelectCategory}
        />
      </div>
      <div className="faq-main">
        <div className="faq-search">
          <FaqSearch />
        </div>
        <div className="faq-list">
          <FaqList selectCategory={selectCategory} />
        </div>
      </div>
    </div>
  );
};
export default FaqUserPage;
