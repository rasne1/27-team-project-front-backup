import { useEffect, useState } from "react";
import "../../faq/css/faq.css";
import { FaqSearch } from "../FaqSearch";
import { FaqSidebar } from "../FaqSidebar";
import { FaqWrite } from "../FaqWrite";
import { FaqAdminList } from "../FaqAdminList";
import { FaqRegisterList } from "../FaqRegisterList";
import { FaqModal } from "../FaqModal";
import { useDispatch } from "react-redux";
import { faqThunks } from "../../../toolkit/slices/faqSlice";

const FaqAdminPage = () => {
  const [selectCategory, setSelectCategory] = useState(1);

  const [editFaq, setEditFaq] = useState(null);

  const [isOpen, setIsOpen] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);

  const [parentEnvId] = useState("0200");

  const dispatcher = useDispatch();

  useEffect(() => {
    dispatcher(faqThunks.refresh(selectCategory));
  }, [selectCategory]);

  const [categoryList, setCategoryList] = useState([
    { id: 1, name: "로그인 관련" },
    { id: 2, name: "설문 관련" },
    { id: 3, name: "교육 관련" },
  ]);

  const addCategory = (newCategory) => {
    setCategoryList((prev) => [...prev, newCategory]);
  };

  return (
    <div className="faq-admin-page">
      {/* 왼쪽 */}
      <div className="faq-admin-left">
        <FaqSearch />
        <FaqWrite
          selectCategory={selectCategory}
          editFaq={editFaq}
          setEditFaq={setEditFaq}
          isOpen={isOpen}
          setIsOpen={setIsOpen}
        />
        <div className="faq-admin-list">
          <div>FAQ 목록들</div>
          <FaqAdminList
            selectCategory={selectCategory}
            setEditFaq={setEditFaq}
            setIsOpen={setIsOpen}
          />
        </div>
      </div>

      <div className="faq-admin-center">
        <FaqSidebar
          selectCategory={selectCategory}
          setSelectCategory={setSelectCategory}
          isAdmin={true}
          categoryList={categoryList}
          openModal={() => setModalOpen(true)}
        />

        {modalOpen && (
          <FaqModal
            parentEnvId={parentEnvId}
            addCategory={addCategory}
            categoryList={categoryList}
            closeModal={() => setModalOpen(false)}
          />
        )}
      </div>

      {/* 오른쪽 */}
      <div className="faq-admin-right">
        <div className="faq-admin-register">
          <div>등록된 FAQ 목록</div>

          <FaqRegisterList selectCategory={selectCategory} />
        </div>
      </div>
    </div>
  );
};

export default FaqAdminPage;
