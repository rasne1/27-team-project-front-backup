import { useState } from "react";
import { useSelector } from "react-redux";

import styles from "../faq/css/Faq.module.css";

export const FaqList = () => {
  const [openId, setOpenId] = useState(null);

  const toggleFaq = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const { faqList } = useSelector((store) => store.faq);

  return (
    <div className={styles.faqUserList}>
      {faqList.map((faq) => {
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
