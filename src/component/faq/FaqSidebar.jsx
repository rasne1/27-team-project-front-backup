import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import styles from "../faq/css/Faq.module.css";

import { faqThunks } from "../../toolkit/slices/faqSlice";

export const FaqSidebar = ({
  selectCategory,
  setSelectCategory,
  isAdmin,
  openModal,
}) => {
  const dispatcher = useDispatch();

  const { categoryList } = useSelector((store) => store.faq);

  useEffect(() => {
    console.log("sidebar mounted");
    dispatcher(faqThunks.categoryList());
  }, []);

  const onDeleteCategory = () => {
    dispatcher(faqThunks.deleteCategory(selectCategory));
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
          onClick={() => setSelectCategory(category.envId)}
        >
          {category.envName}
        </div>
      ))}
    </div>
  );
};
