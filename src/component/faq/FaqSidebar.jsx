export const FaqSidebar = ({ selectCategory, setSelectCategory, isAdmin }) => {
  const categoryList = [
    { id: 1, name: "로그인 관련" },
    { id: 2, name: "설문 관련" },
    { id: 3, name: "교육 관련" },
  ];

  return (
    <div className="faq-category-box">
      {isAdmin && (
        <button className="faq-category-add-button">분야 추가</button>
      )}
      {categoryList.map((category) => (
        <div
          key={category.id}
          className={
            selectCategory === category.id
              ? "faq-category active"
              : "faq-category"
          }
          onClick={() => setSelectCategory(category.id)}
        >
          {category.name}
        </div>
      ))}
    </div>
  );
};
