import { useState } from "react";

export const FaqList = ({ selectCategory }) => {
  const [open, setOpen] = useState(null);

  const faqList = [
    {
      id: 1,
      envName: "로그인 관련",
      question: "비밀번호 변경방법",
      answer: "담당자에게 문의하세요",
    },
    {
      id: 2,
      envName: "설문 관련",
      question: "설문 방법",
      answer: "담당자에게 문의하세요",
    },
  ];

  const onOpenClickHandler = (id) => {
    if (open === id) {
      setOpen(null);
      return;
    }
    setOpen(id);
  };

  return (
    <>
      {faqList
        .filter((faq) => {
          return faq.envName === selectCategory;
        })
        .map((faq) => (
          <div key={faq.id}>
            <div onClick={() => onOpenClickHandler(faq.id)}>{faq.question}</div>
            {open === faq.id && <div>{faq.answer}</div>}
          </div>
        ))}
    </>
  );
};
