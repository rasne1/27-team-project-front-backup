import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import styles from "../faq/css/Faq.module.css";

import { faqThunks } from "../../toolkit/slices/faqSlice";

export const FaqWrite = ({
  setEditFaq,
  selectCategory,
  editFaq,
  isOpen,
  setIsOpen,
  setSelectCategory,
}) => {
  const questionRef = useRef();

  const answerRef = useRef();

  const categoryRef = useRef();

  const dispatcher = useDispatch();

  const { categoryList } = useSelector((store) => store.faq);

  const [questionError, setQuestionError] = useState("");

  const [answerError, setAnswerError] = useState("");

  useEffect(() => {
    if (isOpen && !editFaq && categoryRef.current) {
      categoryRef.current.value = String(selectCategory);
    }
  }, [selectCategory, isOpen, editFaq]);

  useEffect(() => {
    if (isOpen && editFaq && categoryRef.current) {
      questionRef.current.value = editFaq.fqQuestion;

      answerRef.current.value = editFaq.fqAnswer;

      categoryRef.current.value = String(editFaq.envId);
    }
  }, [editFaq, categoryList, isOpen]);

  const onSaveButtonClickHandler = async () => {
    const question = questionRef.current.value;

    const answer = answerRef.current.value;

    const envId = categoryRef.current.value;

    let hasError = false;

    if (!question.trim()) {
      setQuestionError("질문을 입력해주세요.");
      hasError = true;
    } else {
      setQuestionError("");
    }

    if (!answer.trim()) {
      setAnswerError("답변을 입력해주세요.");
      hasError = true;
    } else {
      setAnswerError("");
    }

    if (hasError) {
      return;
    }

    if (editFaq) {
      await dispatcher(
        faqThunks.updateFaq(editFaq.fqId, envId, question, answer),
      );

      setIsOpen(false);
    } else {
      await dispatcher(faqThunks.addFaq(envId, question, answer));
    }

    questionRef.current.value = "";

    answerRef.current.value = "";

    await dispatcher(faqThunks.faqAdminList(envId));

    setEditFaq(null);

    setSelectCategory(envId);

    setIsOpen(false);
  };

  const onCloseButtonClickHandler = () => {
    setIsOpen(false);

    setEditFaq(null);

    questionRef.current.value = "";

    answerRef.current.value = "";
  };

  return (
    <div className={styles.faqWrite}>
      <div className={styles.faqWriteButtonBox}>
        <button
          className={styles.faqWriteButton}
          onClick={() => setIsOpen(true)}
        >
          작성
        </button>
      </div>

      {isOpen && (
        <div className={styles.faqWriteForm}>
          <div className={styles.faqWriteHeader}>
            <h3>{editFaq ? "FAQ 수정" : "FAQ 작성"}</h3>

            <button onClick={onCloseButtonClickHandler}>X</button>
          </div>

          <div className={styles.faqWriteBody}>
            <select ref={categoryRef}>
              {categoryList.map((category) => (
                <option key={category.envId} value={category.envId}>
                  {category.envName}
                </option>
              ))}
            </select>
            <input type="text" placeholder="질문 입력" ref={questionRef} />
            {questionError && (
              <div className={styles.errorMessage}>{questionError}</div>
            )}

            <textarea placeholder="답변 입력" ref={answerRef}></textarea>
            {answerError && (
              <div className={styles.errorMessage}>{answerError}</div>
            )}

            <button className="submit-btn" onClick={onSaveButtonClickHandler}>
              등록
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
