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

  const { adminFaqList, adminAllFaqList, pagination } = useSelector(
    (store) => store.faq,
  );

  useEffect(() => {
    dispatcher(faqThunks.refreshAdmin(selectCategory, 1, 10));
    dispatcher(faqThunks.refreshAdminAllList(selectCategory));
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

  const targetList = keyword.trim() ? adminAllFaqList : adminFaqList;

  const filterList = targetList.filter((faq) =>
    faq.fqQuestion.toLowerCase().includes(keyword.toLowerCase()),
  );

  const pages =
    pagination.totalPages > 0
      ? Array.from(
          {
            length: pagination.endPage - pagination.startPage + 1,
          },
          (_, index) => pagination.startPage + index,
        )
      : [];

  console.log(adminFaqList);
  console.log(keyword);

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
      {!keyword.trim() && (
        <div className={styles.pagination}>
          {pages.map((page) => (
            <button
              key={page}
              onClick={() =>
                dispatcher(faqThunks.refreshAdmin(selectCategory, page, 10))
              }
            >
              {page}
            </button>
          ))}
        </div>
      )}
    </>
  );
};
