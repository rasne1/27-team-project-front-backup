import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import styles from "../faq/css/Faq.module.css";
import { faqActions, faqThunks } from "../../toolkit/slices/faqSlice";
import { FaqConfirmModal } from "./FaqConfirmModal";

export const FaqList = ({ keyword, selectCategory }) => {
  const [openId, setOpenId] = useState(null);

  const toggleFaq = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const { faqList, allFaqList, pagination, error } = useSelector(
    (store) => store.faq,
  );

  const dispatcher = useDispatch();
  useEffect(() => {
    dispatcher(faqThunks.refreshAllList());
  }, [pagination.currentPage]);

  const targetList = keyword.trim() ? allFaqList : faqList;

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

  return (
    <div className={styles.faqUserList}>
      {error && (
        <FaqConfirmModal
          title="오류"
          content={error}
          type="error"
          onOkHandler={() => dispatcher(faqActions.error(null))}
          onCancelHandler={() => dispatcher(faqActions.error(null))}
        />
      )}
      {filterList.length === 0 ? (
        <div>질문이 없습니다. 관리자에게 문의하세요.</div>
      ) : (
        filterList.map((faq) => {
          const isOpen = openId === faq.fqId;

          return (
            <div className={styles.faqUserItem} key={faq.fqId}>
              <div
                className={`${styles.faqUserQuestion} ${
                  isOpen ? styles.open : ""
                }`}
                onClick={() => toggleFaq(faq.fqId)}
              >
                <span className={styles.faqQMark}>Q.</span>

                <span className={styles.faqQuestionText}>{faq.fqQuestion}</span>
              </div>

              {isOpen && (
                <div className={styles.faqUserAnswer}>
                  <div className={styles.faqAMark}>A.</div>

                  <div className={styles.faqAnswerText}>{faq.fqAnswer}</div>
                </div>
              )}
            </div>
          );
        })
      )}
      {!keyword.trim() && pages.length > 0 && (
        <div className={styles.pagination}>
          <button
            disabled={pagination.currentPage <= 5}
            onClick={() => {
              setOpenId(null);
              dispatcher(
                faqThunks.refresh(
                  selectCategory,
                  pagination.startPage - 10,
                  10,
                ),
              );
            }}
          >
            {"<"}
          </button>

          {pages.map((page) => (
            <button
              key={page}
              onClick={() => {
                setOpenId(null);
                dispatcher(faqThunks.refresh(selectCategory, page, 10));
              }}
            >
              {page}
            </button>
          ))}

          <button
            disabled={pagination.currentPage + 5 > pagination.totalPages}
            onClick={() => {
              setOpenId(null);
              dispatcher(
                faqThunks.refresh(selectCategory, pagination.endPage + 10, 10),
              );
            }}
          >
            {">"}
          </button>
        </div>
      )}
    </div>
  );
};
