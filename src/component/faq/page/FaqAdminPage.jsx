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
  const [selectCategory, setSelectCategory] = useState("0201");

  const [keyword, setKeyword] = useState("");

  const [editFaq, setEditFaq] = useState(null);

  const [isOpen, setIsOpen] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);

  const [parentEnvId] = useState("040000");

  const dispatcher = useDispatch();

  useEffect(() => {
    dispatcher(faqThunks.refresh(selectCategory));
  }, [selectCategory]);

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
            closeModal={() => setModalOpen(false)}
          />
        )}
      </div>

      <div className={styles.faqAdminRight}>
        <FaqSearch setKeyword={setKeyword} />

        <FaqWrite
          selectCategory={selectCategory}
          setSelectCategory={setSelectCategory}
          editFaq={editFaq}
          setEditFaq={setEditFaq}
          isOpen={isOpen}
          setIsOpen={setIsOpen}
        />

        <div className={styles.faqAdminList}>
          <div>FAQ 목록들</div>

          <FaqAdminList
            keyword={keyword}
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
