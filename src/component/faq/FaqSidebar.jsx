import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import styles from "../faq/css/Faq.module.css";

import { faqThunks } from "../../toolkit/slices/faqSlice";

export const FaqSidebar = ({
  selectCategory,
  setSelectCategory,
  setKeyword,
  isAdmin,
  openModal,
}) => {
  const [envParentId] = useState("040000");
  const dispatcher = useDispatch();

  const { categoryList } = useSelector((store) => store.faq);

  useEffect(() => {
    dispatcher(faqThunks.categoryList(envParentId));
  }, []);

  const onDeleteCategory = () => {
    if (confirm("삭제하시겠습니까?")) {
      dispatcher(faqThunks.deleteCategory(selectCategory, envParentId));
    }
  };

  return (
    <div className={styles.faqCategoryBox}>
      {isAdmin && (
        <>
          <button className={styles.faqCategoryAddButton} onClick={openModal}>
            분야 추가
          </button>
          <button
            className={styles.faqCategoryAddButton}
            onClick={onDeleteCategory}
          >
            분야 삭제
          </button>
        </>
      )}

      {categoryList.map((category) => (
        <div
          key={category.envId}
          className={`${styles.faqCategory} ${
            selectCategory === category.envId ? styles.active : ""
          }`}
          onClick={() => {
            setKeyword("");
            setSelectCategory(category.envId);
          }}
        >
          {category.envName}
        </div>
      ))}
    </div>
  );
};
