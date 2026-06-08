import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import styles from "../faq/css/Faq.module.css";
import { faqThunks } from "../../toolkit/slices/faqSlice";
import { MessageInput } from "../template/MessageInput";
import { FaqConfirmModal } from "./FaqConfirmModal";

export const FaqWrite = ({
  setEditFaq,
  selectCategory,
  editFaq,
  isOpen,
  setIsOpen,
  setSelectCategory,
}) => {
  const [modalInfo, setModalInfo] = useState(null);

  const [question, setQuestion] = useState("");

  const [answer, setAnswer] = useState("");

  const [envId, setEnvId] = useState(selectCategory);

  const dispatcher = useDispatch();

  const { categoryList } = useSelector((store) => store.faq);

  const [questionError, setQuestionError] = useState("");

  const [answerError, setAnswerError] = useState("");

  useEffect(() => {
    if (isOpen && !editFaq) {
      setEnvId(selectCategory);
    }
  }, [selectCategory, isOpen, editFaq]);

  useEffect(() => {
    if (isOpen && editFaq) {
      setQuestion("");

      setAnswer("");

      setQuestionError("");

      setAnswerError("");

      setQuestion(editFaq.fqQuestion);
      setAnswer(editFaq.fqAnswer);
      setEnvId(String(editFaq.envId));
    }
  }, [editFaq, categoryList, isOpen]);

  const onSaveButtonClickHandler = async () => {
    setQuestionError("");

    setAnswerError("");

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

    setQuestion("");

    setAnswer("");

    await dispatcher(faqThunks.refreshAdmin(selectCategory, 1, 10));

    setEditFaq(null);

    setSelectCategory(envId);

    setIsOpen(false);
  };

  const onCloseButtonClickHandler = () => {
    setIsOpen(false);

    setEditFaq(null);

    setQuestion("");

    setAnswer("");

    setQuestionError("");
    setAnswerError("");
  };

  const onAllfaqDeleteByCategoryId = () => {
    setModalInfo({
      title: "질문 전체 삭제",
      content: "해당분야의 질문을 전체 삭제 하시겠습니까?",
      onOkHandler: async () => {
        dispatcher(faqThunks.deleteAllFaq(selectCategory));
        setModalInfo(null);
      },
    });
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
        <button
          className={`cancel-btn ${styles.deleteAllButton}`}
          onClick={() => onAllfaqDeleteByCategoryId(true)}
        >
          전체 삭제
        </button>
      </div>

      {isOpen && (
        <div className={styles.faqWriteForm}>
          <div className={styles.faqWriteHeader}>
            <h3>{editFaq ? "FAQ 수정" : "FAQ 작성"}</h3>

            <button onClick={onCloseButtonClickHandler}>X</button>
          </div>

          <div className={styles.faqWriteBody}>
            <select value={envId} onChange={(e) => setEnvId(e.target.value)}>
              {categoryList.map((category) => (
                <option key={category.envId} value={category.envId}>
                  {category.envName}
                </option>
              ))}
            </select>
            <MessageInput
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="질문 입력"
              message={
                questionError ? { error: true, content: questionError } : ""
              }
            />

            {answerError && (
              <div className={styles.errorMessage}> {answerError}</div>
            )}
            <textarea
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder="답변 입력"
            />

            <button className="submit-btn" onClick={onSaveButtonClickHandler}>
              등록
            </button>
          </div>
        </div>
      )}
      {modalInfo && (
        <FaqConfirmModal
          title={modalInfo.title}
          content={modalInfo.content}
          onOkHandler={modalInfo.onOkHandler}
          onCancelHandler={() => setModalInfo(false)}
        />
      )}
    </div>
  );
};
