import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import styles from "../faq/css/Faq.module.css";

import { faqActions } from "../../toolkit/slices/faqSlice";

export const FaqModal = ({ closeModal, parentEnvId }) => {
  const [envId, setEnvId] = useState("");

  const [envName, setEnvName] = useState("");

  const [errorMessage, setErrorMessage] = useState("");

  const dispatcher = useDispatch();

  const categoryList = useSelector((store) => store.faq.categoryList);

  const handleAdd = () => {
    const isDuplicate = categoryList.some(
      (category) => category.id === parseInt(envId),
    );

    if (isDuplicate) {
      setErrorMessage("이미 존재하는 분야 아이디입니다.");

      return;
    }

    const newCategory = {
      id: parseInt(envId),

      name: envName,

      parentEnvId,
    };

    dispatcher(faqActions.addCategory(newCategory));

    closeModal();
  };

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalContainer}>
        <h3>분야 추가</h3>

        <input value={parentEnvId} disabled />

        <input
          value={envId}
          onChange={(e) => setEnvId(e.target.value)}
          placeholder="분야 아이디"
        />

        {errorMessage && (
          <div className={styles.modalErrorMessage}>{errorMessage}</div>
        )}

        <input
          value={envName}
          onChange={(e) => setEnvName(e.target.value)}
          placeholder="분야 이름 입력"
        />

        <div className={styles.modalButtonBox}>
          <button onClick={closeModal}>취소</button>

          <button onClick={handleAdd}>추가</button>
        </div>
      </div>
    </div>
  );
};
