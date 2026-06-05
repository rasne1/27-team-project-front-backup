import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import styles from "../faq/css/Faq.module.css";

import { faqActions, faqThunks } from "../../toolkit/slices/faqSlice";
import { FaqConfirmModal } from "./FaqConfirmModal";

export const FaqAdminList = ({
  selectCategory,
  setEditFaq,
  setIsOpen,
  keyword,
}) => {
  const dispatcher = useDispatch();

  const [modalInfo, setModalInfo] = useState(null);

  const { adminFaqList, adminAllFaqList, pagination, error } = useSelector(
    (store) => store.faq,
  );

  useEffect(() => {
    dispatcher(faqThunks.refreshAdmin(selectCategory, 1, 10));
    dispatcher(faqThunks.refreshAdminAllList(selectCategory));
  }, [selectCategory]);

  const onDeleteHandler = async (id) => {
    setModalInfo({
      title: "자주묻는질문",
      content: "삭제하시겠습니까?",
      onOkHandler: async () => {
        await dispatcher(faqThunks.deleteFaq(id, selectCategory));
        setEditFaq((prev) => {
          if (prev?.fqId === id) {
            setIsOpen(false);

            return null;
          }

          return prev;
        });
        setModalInfo(null);
      },
    });
  };

  const onRegisterClickHandler = (faqId, fqDisplayYn) => {
    setModalInfo({
      title: "일반 사용자 노출등록",
      content:
        fqDisplayYn === "N" ? "등록하시겠습니까?" : "등록해제 하시겠습니까?",
      onOkHandler: async () => {
        dispatcher(
          faqThunks.registerFaq(faqId, selectCategory, pagination.currentPage),
        );
        setModalInfo(null);
      },
    });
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

  return (
    <>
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
        <h2>등록된 질문이 없습니다.</h2>
      ) : (
        filterList.map((faq) => {
          return (
            <div className={styles.faqItem} key={faq.fqId}>
              <div className={styles.faqItemTop}>
                {faq.fqDisplayYn !== "Y" ? (
                  <button
                    className="submit-btn"
                    onClick={() =>
                      onRegisterClickHandler(faq.fqId, faq.fqDisplayYn)
                    }
                  >
                    등록
                  </button>
                ) : (
                  <button
                    className={styles.unregisterButton}
                    onClick={() =>
                      onRegisterClickHandler(faq.fqId, faq.fqDisplayYn)
                    }
                  >
                    해제
                  </button>
                )}

                <button
                  className="ok-btn"
                  onClick={() => {
                    setEditFaq(faq);

                    setIsOpen(true);
                  }}
                >
                  수정
                </button>

                <button
                  className="cancel-btn"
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
      {!keyword.trim() && pages.length > 0 && (
        <div className={styles.pagination}>
          <button
            disabled={pagination.currentPage <= 10}
            onClick={() =>
              dispatcher(
                faqThunks.refreshAdmin(
                  selectCategory,
                  pagination.startPage - 10,
                  10,
                ),
              )
            }
          >
            {"<"}
          </button>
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
          <button
            disabled={pagination.currentPage + 10 > pagination.totalPages}
            onClick={() =>
              dispatcher(
                faqThunks.refreshAdmin(
                  selectCategory,
                  pagination.endPage + 10,
                  10,
                ),
              )
            }
          >
            {">"}
          </button>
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
    </>
  );
};
