import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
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
    dispatcher(faqThunks.categoryList());
  }, []);

  console.log(categoryList);
  return (
    <div className="faq-category-box">
      {isAdmin && (
        <button className="faq-category-add-button" onClick={openModal}>
          분야 추가
        </button>
      )}
      {categoryList.map((category) => (
        <div
          key={category.envId}
          className={
            selectCategory === category.envId
              ? "faq-category active"
              : "faq-category"
          }
          onClick={() => setSelectCategory(category.envId)}
        >
          {category.envName}
        </div>
      ))}
    </div>
  );
};
