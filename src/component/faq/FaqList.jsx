import { useState } from "react";
import { useSelector } from "react-redux";

export const FaqList = () => {
  const [openId, setOpenId] = useState(null);

  const toggleFaq = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const { faqList } = useSelector((store) => store.faq);

  return (
    <>
      {faqList.map((faq) => (
        <div className="faq-item" key={faq.fqId}>
          <div className="faq-question" onClick={() => toggleFaq(faq.fqId)}>
            {faq.fqQuestion}
          </div>
          <div className="window">
            {openId === faq.fqId && (
              <div className="faq-answer">{faq.fqAnswer}</div>
            )}
          </div>
        </div>
      ))}
    </>
  );
};
