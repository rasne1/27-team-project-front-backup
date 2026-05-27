import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import styles from "../faq/css/Faq.module.css";

import { faqThunks } from "../../toolkit/slices/faqSlice";
import { Input } from "../template/Input";
import { MessageInput } from "../template/MessageInput";

export const FaqModal = ({ closeModal, envParentId }) => {
  const [envId, setEnvId] = useState("");

  const [envName, setEnvName] = useState("");

  const [errorMessage, setErrorMessage] = useState("");

  const dispatcher = useDispatch();

  const categoryList = useSelector((store) => store.faq.categoryList);

  const handleAdd = () => {
    const isDuplicate = categoryList.some(
      (category) => category.envId === envId,
    );

    if (isDuplicate) {
      setErrorMessage("이미 존재하는 분야 아이디입니다.");

      return;
    }

    const newCategory = {
      envId,

      envName,

      envParentId: envParentId,
    };

    dispatcher(faqThunks.addCategory(newCategory));

    closeModal();
  };

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalContainer}>
        <h3>분야 추가</h3>

        <Input value={envParentId} label={"상위분야ID"} disabled />

        <MessageInput
          value={envId}
          label={"하위분야ID"}
          onChange={(e) => setEnvId(e.target.value)}
          placeholder="분야 아이디 ex)040100"
          message={errorMessage ? { error: true, content: errorMessage } : ""}
        />

        <Input
          value={envName}
          label={"분야 이름"}
          onChange={(e) => setEnvName(e.target.value)}
          placeholder="분야 이름 입력"
        />

        <button className="cancel-btn" onClick={closeModal}>
          취소
        </button>
        <button className="submit-btn" onClick={handleAdd}>
          추가
        </button>
      </div>
    </div>
  );
};
