export const FaqAdminList = ({
  faqList,
  RegisterClickHandler,
  selectCategory,
}) => {
  const onDeleteHandler = () => {};

  return (
    <>
      {faqList
        .filter((faq) => {
          return faq.envId === selectCategory;
        })
        .map((faq) => (
          <div className="faq-item" key={faq.id}>
            {faq.display !== "Y" && (
              <button onClick={() => RegisterClickHandler(faq.id)}>등록</button>
            )}
            <button onClick={() => onDeleteHandler(faq.id)}>수정</button>
            <button>삭제</button>
            <div>{faq.question}</div>
            <div>{faq.answer}</div>
          </div>
        ))}
    </>
  );
};
