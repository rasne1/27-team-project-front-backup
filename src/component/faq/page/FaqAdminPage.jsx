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
  const [selectCategory, setSelectCategory] = useState("040100");

  const [keyword, setKeyword] = useState("");

  const [editFaq, setEditFaq] = useState(null);

  const [isOpen, setIsOpen] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);

  const [envParentId] = useState("040000");

  const dispatcher = useDispatch();

  useEffect(() => {
    dispatcher(faqThunks.refresh(selectCategory, 1, 10));
  }, [selectCategory]);

  return (
    <div className={styles.faqAdminPage}>
      {/* 왼쪽 */}
      <div className={styles.faqAdminLeft}>
        <FaqSidebar
          selectCategory={selectCategory}
          setSelectCategory={setSelectCategory}
          setKeyword={setKeyword}
          isAdmin={true}
          openModal={() => setModalOpen(true)}
        />

        {modalOpen && (
          <FaqModal
            envParentId={envParentId}
            closeModal={() => setModalOpen(false)}
          />
        )}
      </div>

      <div className={styles.faqAdminRight}>
        <div>분야별 검색</div>
        <FaqSearch keyword={keyword} setKeyword={setKeyword} />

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
