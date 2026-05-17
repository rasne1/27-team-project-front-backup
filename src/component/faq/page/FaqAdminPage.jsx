import { useEffect, useState } from "react";
import styles from "../../faq/css/Faq.module.css";

import { FaqSearch } from "../FaqSearch";
import { FaqSidebar } from "../FaqSidebar";
import { FaqWrite } from "../FaqWrite";
import { FaqAdminList } from "../FaqAdminList";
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
    <div className={styles.faqAdminPage}>
      {/* 왼쪽 */}
      <div className={styles.faqAdminLeft}>
        <FaqSidebar
          selectCategory={selectCategory}
          setSelectCategory={setSelectCategory}
          isAdmin={true}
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

      <div className={styles.faqAdminRight}>
        <FaqSearch />

        <FaqWrite
          selectCategory={selectCategory}
          editFaq={editFaq}
          setEditFaq={setEditFaq}
          isOpen={isOpen}
          setIsOpen={setIsOpen}
        />

        <div className={styles.faqAdminList}>
          <div>FAQ 목록들</div>

          <FaqAdminList
            selectCategory={selectCategory}
            setEditFaq={setEditFaq}
            setIsOpen={setIsOpen}
          />
        </div>
      </div>
    </div>
  );
};

export default FaqAdminPage;
