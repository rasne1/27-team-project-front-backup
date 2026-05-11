export const FaqRegisterList = ({ faqList, selectCategory }) => {
  return (
    <>
      {faqList
        .filter((faq) => {
          return faq.envId === selectCategory && faq.display === "Y";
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
