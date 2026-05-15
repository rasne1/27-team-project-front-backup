import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { faqThunks } from "../../toolkit/slices/faqSlice";

export const FaqAdminList = ({ selectCategory, setEditFaq, setIsOpen }) => {
  const onDeleteHandler = async (id) => {
    if (confirm("삭제하시겠습니까?")) {
      await dispatcher(faqThunks.deleteFaq(id, selectCategory));
    }
    setEditFaq((prev) => {
      if (prev?.fqId === id) {
        setIsOpen(false);
        return null;
      }

      return prev;
    });
  };

  const dispatcher = useDispatch();

  const { adminFaqList } = useSelector((store) => store.faq);

  useEffect(() => {
    dispatcher(faqThunks.refreshAdmin(selectCategory));
  }, [selectCategory]);

  const onRegisterClickHandler = (faqId, fqDisplayYn) => {
    if (
      fqDisplayYn == "N"
        ? confirm("등록하시겠습니까?")
        : confirm("등록해제 하시겠습니까?")
    ) {
      dispatcher(faqThunks.registerFaq(faqId, selectCategory));
    }
  };

  return (
    <>
      {adminFaqList.map((faq) => {
        return (
          <div className="faq-item" key={faq.fqId}>
            {faq.fqDisplayYn !== "Y" ? (
              <button
                onClick={() =>
                  onRegisterClickHandler(faq.fqId, faq.fqDisplayYn)
                }
              >
                등록
              </button>
            ) : (
              <button
                onClick={() =>
                  onRegisterClickHandler(faq.fqId, faq.fqDisplayYn)
                }
              >
                등록해제
              </button>
            )}

            <button
              onClick={() => {
                setEditFaq(faq);
                setIsOpen(true);
              }}
            >
              수정
            </button>

            <button onClick={() => onDeleteHandler(faq.fqId)}>삭제</button>

            <div>{faq.fqQuestion}</div>
            <div>{faq.fqAnswer}</div>
          </div>
        );
      })}
    </>
  );
};
