import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import styles from "../faq/css/Faq.module.css";

import { faqThunks } from "../../toolkit/slices/faqSlice";

export const FaqAdminList = ({
  selectCategory,
  setEditFaq,
  setIsOpen,
  keyword,
}) => {
  const dispatcher = useDispatch();

  const { adminFaqList } = useSelector((store) => store.faq);

  useEffect(() => {
    dispatcher(faqThunks.refreshAdmin(selectCategory));
  }, [selectCategory]);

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

  const onRegisterClickHandler = (faqId, fqDisplayYn) => {
    if (
      fqDisplayYn === "N"
        ? confirm("등록하시겠습니까?")
        : confirm("등록해제 하시겠습니까?")
    ) {
      dispatcher(faqThunks.registerFaq(faqId, selectCategory));
    }
  };

  const filterList = adminFaqList.filter((faq) =>
    faq.fqQuestion.toLowerCase().includes(keyword.toLowerCase()),
  );

  return (
    <>
      {filterList.length === 0 ? (
        <div>질문이 없습니다. 질문을 등록하세요.</div>
      ) : (
        filterList.map((faq) => {
          return (
            <div className={styles.faqItem} key={faq.fqId}>
              <div className={styles.faqItemTop}>
                {faq.fqDisplayYn !== "Y" ? (
                  <button
                    className={`${styles.faqActionButton} ${styles.registerButton}`}
                    onClick={() =>
                      onRegisterClickHandler(faq.fqId, faq.fqDisplayYn)
                    }
                  >
                    등록
                  </button>
                ) : (
                  <button
                    className={`${styles.faqActionButton} ${styles.unregisterButton}`}
                    onClick={() =>
                      onRegisterClickHandler(faq.fqId, faq.fqDisplayYn)
                    }
                  >
                    등록해제
                  </button>
                )}

                <button
                  className={`${styles.faqActionButton} ${styles.editButton}`}
                  onClick={() => {
                    setEditFaq(faq);

                    setIsOpen(true);
                  }}
                >
                  수정
                </button>

                <button
                  className={`${styles.faqActionButton} ${styles.deleteButton}`}
                  onClick={() => onDeleteHandler(faq.fqId)}
                >
                  삭제
                </button>
              </div>

              <div className={styles.faqQuestionBox}>
                <div className={styles.faqQuestionTitle}>질문</div>

                <div className={styles.faqQuestionText}>{faq.fqQuestion}</div>
              </div>

              <div className={styles.faqAnswerBox}>
                <div className={styles.faqAnswerTitle}>답변</div>

                <div className={styles.faqAnswerText}>{faq.fqAnswer}</div>
              </div>
            </div>
          );
        })
      )}
    </>
  );
};
