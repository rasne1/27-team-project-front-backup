import { useState } from "react";
import styles from "./css/Environment.module.css";

function ENVParent({
  parentList,
  selectedParent,
  setSelectedParent,
  addParent,
  deleteParent,
  updateParent,
}) {
  const [id, setId] = useState("");
  const [name, setName] = useState("");

  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");

  const handleAdd = () => {
    if (!id && !name) {
      alert("ID와 변수명을 입력하세요");
      return;
    } else if (!id) {
      alert("ID를 입력하세요");
      return;
    } else if (!name) {
      alert("변수명을 입력하세요");
      return;
    } else if (!/^\d+$/.test(id)) {
      alert("ID는 숫자만 입력 가능합니다");
      return;
    }

    const isDuplicate = parentList.some((item) => item.envId === id);

    if (isDuplicate) {
      alert("이미 사용중인 아이디입니다. 다른 아이디를 입력하세요");
      return;
    }

    const now = new Date().toLocaleString();

    const newParent = {
      envId: id,
      envName: name,
      envParentId: null,
      envRequired: 1,
      envCreateId: "admin",
      envCreateDate: now,
      envModifyId: null,
      envModifyDate: null,
    };

    addParent(newParent);

    setSelectedParent(id);

    setId("");
    setName("");
  };

  const startEdit = (item) => {
    setEditingId(item.envId);
    setEditName(item.envName);
  };

  const saveEdit = (envId) => {
    updateParent(envId, editName);

    setEditingId(null);
    setEditName("");
  };

  return (
    <div className={styles.leftPanel}>
      <div className={styles.card}>
        <h2>상위 분류</h2>

        <div className={styles.addForm}>
          <div className={styles.formGroup}>
            <label>환경 변수 ID</label>

            <input
              type="text"
              placeholder="ID를 입력하세요"
              maxLength={4}
              value={id}
              onChange={(e) => setId(e.target.value)}
            />
          </div>

          <div className={styles.formGroup}>
            <label>환경 변수명</label>

            <input
              type="text"
              placeholder="변수명을 입력하세요"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className={styles.formGroup}>
            <label>&nbsp;</label>

            <button className={styles.blueBtn} onClick={handleAdd}>
              + 추가
            </button>
          </div>
        </div>

        <table className={styles.table}>
          <thead>
            <tr>
              <th>환경 변수 ID</th>
              <th>환경 변수명</th>
              <th>관리</th>
            </tr>
          </thead>

          <tbody>
            {parentList.map((item) => (
              <tr
                key={item.envId}
                className={
                  selectedParent === item.envId ? styles.activeRow : ""
                }
                onClick={() => setSelectedParent(item.envId)}
              >
                <td>{item.envId}</td>

                <td>
                  {editingId === item.envId ? (
                    <input
                      type="text"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                    />
                  ) : (
                    item.envName
                  )}
                </td>

                <td>
                  <div className={styles.iconGroup}>
                    {editingId === item.envId ? (
                      <button
                        className={styles.iconBtn}
                        onClick={(e) => {
                          e.stopPropagation();

                          saveEdit(item.envId);
                        }}
                      >
                        💾
                      </button>
                    ) : (
                      <button
                        className={styles.iconBtn}
                        onClick={(e) => {
                          e.stopPropagation();

                          startEdit(item);
                        }}
                      >
                        ✏️
                      </button>
                    )}

                    <button
                      className={`${styles.iconBtn} ${styles.iconDelete}`}
                      onClick={(e) => {
                        e.stopPropagation();

                        deleteParent(item.envId);
                      }}
                    >
                      🗑
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ENVParent;
