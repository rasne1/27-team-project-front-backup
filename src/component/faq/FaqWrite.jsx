import { useEffect, useRef } from "react";
import { useDispatch } from "react-redux";
import { faqThunks } from "../../toolkit/slices/faqSlice";

export const FaqWrite = ({
  selectCategory,
  setEditFaq,
  editFaq,
  isOpen,
  setIsOpen,
}) => {
  const questionRef = useRef();

  const answerRef = useRef();

  const dispatcher = useDispatch();

  useEffect(() => {
    if (editFaq) {
      questionRef.current.value = editFaq.fqQuestion;

      answerRef.current.value = editFaq.fqAnswer;
    }
  }, [editFaq]);

  const onSaveButtonClickHandler = () => {
    const question = questionRef.current.value;

    const answer = answerRef.current.value;

    if (editFaq) {
      dispatcher(
        faqThunks.updateFaq(editFaq.fqId, selectCategory, question, answer),
      );

      setEditFaq(null);

      questionRef.current.value = "";

      answerRef.current.value = "";

      setIsOpen(false);
    } else {
      dispatcher(faqThunks.addFaq(selectCategory, question, answer));

      questionRef.current.value = "";

      answerRef.current.value = "";
    }

    setEditFaq(null);
  };

  const onCloseButtonClickHandler = () => {
    setIsOpen(false);

    setEditFaq(null);

    questionRef.current.value = "";

    answerRef.current.value = "";
  };

  return (
    <div className="faq-write">
      <div className="faq-write-button-box">
        <button className="faq-write-button" onClick={() => setIsOpen(true)}>
          작성
        </button>
      </div>

      {isOpen && (
        <div className="faq-write-form">
          <div className="faq-write-header">
            <h3>{editFaq ? "FAQ 수정" : "FAQ 작성"}</h3>

            <button onClick={onCloseButtonClickHandler}>X</button>
          </div>

          <div className="faq-write-body">
            <input type="text" placeholder="질문 입력" ref={questionRef} />

            <textarea placeholder="답변 입력" ref={answerRef}></textarea>

            <button
              className="faq-submit-button"
              onClick={onSaveButtonClickHandler}
            >
              등록
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
