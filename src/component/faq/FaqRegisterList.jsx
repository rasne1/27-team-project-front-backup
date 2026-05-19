import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { faqThunks } from "../../toolkit/slices/faqSlice";

export const FaqRegisterList = ({ selectCategory, RegisterClickHandler }) => {
  const dispatcher = useDispatch();

  useEffect(() => {
    dispatcher(faqThunks.refresh(selectCategory));
  }, [selectCategory]);

  const { faqList } = useSelector((store) => store.faq);

  const onRegisterClickHandler = (faqId) => {
    dispatcher(faqThunks.registerFaq(faqId, selectCategory));
  };

  return (
    <>
      {faqList.map((faq) => (
        <div className="faq-item" key={faq.fqId}>
          <button onClick={() => onRegisterClickHandler(faq.fqId)}>
            등록해제
          </button>
          <div>{faq.fqQuestion}</div>

          <div>{faq.fqAnswer}</div>
        </div>
      ))}
    </>
  );
};
