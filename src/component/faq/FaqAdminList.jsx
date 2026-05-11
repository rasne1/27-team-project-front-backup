export const FaqAdminList = ({ faqList, selectCategory }) => {
  return (
    <>
      {faqList
        .filter((faq) => {
          return faq.envId === selectCategory;
        })
        .map((faq) => (
          <div className="faq-item" key={faq.id}>
            <div>{faq.question}</div>

            <div>{faq.answer}</div>
          </div>
        ))}
    </>
  );
};
