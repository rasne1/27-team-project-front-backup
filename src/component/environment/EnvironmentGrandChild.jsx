import React, { useState } from "react";
import styles from "./css/Environment.module.css";
import { createEnvironment } from "../../https/environment/environmentFetch";
import "../template/css/input.module.css";
import { Input } from "../template/Input";

function ENVGrandChild({
  selectedChildName,
  selectedChild,
  grandChildList,
  updateGrandChild,
  addGrandChild,
  selectedGrandChild,
  setSelectedGrandChild,
}) {
  const [id, setId] = useState("");
  const [name, setName] = useState("");
  const [order, setOrder] = useState("");
  const [logicName, setLogicName] = useState("");

  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editOrder, setEditOrder] = useState("");
  const [editLogicName, setEditLogicName] = useState("");

  const startEdit = (item) => {
    setEditingId(item.envId);
    setEditName(item.envName);
    setEditOrder(item.envOrder);
    setEditLogicName(item.envLogicName);
  };

  const saveEdit = async (envId) => {
    const isConfirm = window.confirm("수정하시겠습니까?");

    if (!isConfirm) {
      return;
    }

    await updateGrandChild(
      envId,
      editName,
      editOrder ? Number(editOrder) : null,
      editLogicName,
    );

    setEditingId(null);
    setEditName("");
    setEditOrder("");
    setEditLogicName("");
  };

  const handleAdd = async () => {
    if (!id || !name) {
      alert("ID와 변수명을 입력하세요");
      return;
    }

    if (!/^\d+$/.test(id)) {
      alert("ID는 숫자만 입력 가능합니다");
      return;
    }

    if (order && !/^\d+$/.test(order)) {
      alert("순서는 숫자만 입력 가능합니다");
      return;
    }

    const isDuplicate = grandChildList.some((item) => item.envId === id);

    if (isDuplicate) {
      alert("이미 사용중인 아이디입니다");
      return;
    }

    const requestData = {
      envId: id,
      envName: name,
      envParentId: selectedChild,
      envLogicName: logicName,
      envOrder: order ? Number(order) : null,
    };

    const response = await createEnvironment(requestData);

    if (!response.result) {
      alert("저장 실패");
      return;
    }

    await addGrandChild();

    setSelectedGrandChild(id);

    setId("");
    setName("");
    setOrder("");
    setLogicName("");
  };

  return (
    <div className={styles.card}>
      <div className={styles.topHeader}>
        <h2 className={styles.title}>
          <span>{selectedChildName}</span>
          하위 분류
        </h2>
      </div>
      <div className={styles.addForm}>
        <div className={styles.formGroup}>
          <label>환경 변수 ID</label>

          <input
            type="text"
            placeholder="ID"
            maxLength={6}
            value={id}
            onChange={(e) => setId(e.target.value)}
          />
        </div>

        <div className={styles.formGroup}>
          <label>환경 변수명</label>

          <input
            type="text"
            placeholder="변수명"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className={styles.formGroup}>
          <label>순서</label>

          <input
            type="text"
            placeholder="순서"
            maxLength={2}
            value={order}
            onChange={(e) => setOrder(e.target.value)}
          />
        </div>

        <div className={styles.formGroup}>
          <label>논리명</label>

          <input
            type="text"
            placeholder="논리명"
            value={logicName}
            onChange={(e) => setLogicName(e.target.value)}
          />
        </div>

        <div className={styles.formGroup}>
          <label>&nbsp;</label>

          <button className={styles.addBtn} onClick={handleAdd}>
            + 추가
          </button>
        </div>
      </div>
      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>환경 변수 ID</th>
              <th>환경 변수명</th>
              <th>관리</th>
            </tr>
          </thead>

          <tbody>
            {grandChildList.length === 0 ? (
              <tr>
                <td colSpan="3" className={styles.emptyMessage}>
                  데이터가 없습니다.
                </td>
              </tr>
            ) : (
              grandChildList.map((item) => (
                <React.Fragment key={item.envId}>
                  <tr
                    className={
                      selectedGrandChild === item.envId ? styles.activeRow : ""
                    }
                    onClick={() =>
                      setSelectedGrandChild(
                        selectedGrandChild === item.envId ? null : item.envId,
                      )
                    }
                  >
                    <td>{item.envId}</td>

                    <td>
                      {editingId === item.envId ? (
                        <div className={styles.editForm}>
                          <input
                            type="text"
                            value={editName}
                            onChange={(e) => setEditName(e.target.value)}
                          />

                          <input
                            type="text"
                            placeholder="순서"
                            value={editOrder}
                            onChange={(e) => setEditOrder(e.target.value)}
                          />

                          <input
                            type="text"
                            placeholder="논리명"
                            value={editLogicName}
                            onChange={(e) => setEditLogicName(e.target.value)}
                          />
                        </div>
                      ) : (
                        item.envName
                      )}
                    </td>

                    <td>
                      <div className={styles.iconGroup}>
                        {editingId === item.envId ? (
                          <>
                            <button
                              className={styles.textBtn}
                              onClick={(e) => {
                                e.stopPropagation();

                                saveEdit(item.envId);
                              }}
                            >
                              저장
                            </button>

                            <button
                              className={styles.textDeleteBtn}
                              onClick={(e) => {
                                e.stopPropagation();

                                setEditingId(null);
                                setEditName("");
                                setEditOrder("");
                                setEditLogicName("");
                              }}
                            >
                              취소
                            </button>
                          </>
                        ) : (
                          <>
                            <button
                              className={styles.textBtn}
                              onClick={(e) => {
                                e.stopPropagation();

                                startEdit(item);
                              }}
                            >
                              수정
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>

                  {selectedGrandChild === item.envId &&
                    editingId !== item.envId && (
                      <tr className={styles.detailRow}>
                        <td colSpan="3">
                          <div className={styles.detailBox}>
                            <p>논리명 : {item.envLogicName ?? "-"}</p>
                            <p>등록자 : {item.usrCreateId}</p>
                            <p>등록일 : {item.envCreateDate}</p>
                            <p>수정자 : {item.usrModifyId ?? "-"}</p>
                            <p>수정일 : {item.envModifyDate ?? "-"}</p>
                          </div>
                        </td>
                      </tr>
                    )}
                </React.Fragment>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ENVGrandChild;
