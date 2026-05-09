export const FaqSidebar = ({ selectCategory, setSelectCategory }) => {
  const categoryList = ["로그인 관련", "설문 관련", "교육관련"];

  return (
    <div>
      {categoryList.map((category) => (
        <button key={category} onClick={() => setSelectCategory(category)}>
          {category}
        </button>
      ))}
    </div>
  );
};
