import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import styles from "../faq/css/Faq.module.css";
import { faqThunks } from "../../toolkit/slices/faqSlice";

export const FaqList = ({ keyword }) => {
  const [openId, setOpenId] = useState(null);

  const toggleFaq = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const { faqList, allFaqList } = useSelector((store) => store.faq);

  const dispatcher = useDispatch();
  useEffect(() => {
    dispatcher(faqThunks.refreshAllList());
  }, []);

  const targetList = keyword.trim() ? allFaqList : faqList;

  const filterList = targetList.filter((faq) =>
    faq.fqQuestion.toLowerCase().includes(keyword.toLowerCase()),
  );

  return (
    <div className={styles.faqUserList}>
      {filterList.map((faq) => {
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

              <span className={styles.faqToggleIcon}>{isOpen ? "−" : "+"}</span>
            </div>

            {isOpen && (
              <div className={styles.faqUserAnswer}>
                <div className={styles.faqAMark}>A.</div>

                <div className={styles.faqAnswerText}>{faq.fqAnswer}</div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
