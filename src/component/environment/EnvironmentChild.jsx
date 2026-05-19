import React, { useState } from "react";
import styles from "./css/Environment.module.css";

function ENVChild({
  selectedParentName,
  childList,
  deleteChild,
  updateChild,
  selectedChild,
  setSelectedChild,
}) {
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");

  const startEdit = (item) => {
    setEditingId(item.envId);
    setEditName(item.envName);
  };

  const saveEdit = (envId) => {
    updateChild(envId, editName);

    setEditingId(null);
    setEditName("");
  };

  return (
    <div className={styles.card}>
      <div className={styles.topHeader}>
        <h2>
          하위 분류
          <span>{selectedParentName}</span>
        </h2>

        <div className={styles.searchBox}>
          <input type="text" placeholder="환경 변수명 검색" />

          <button>🔍</button>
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
          {childList.map((item) => (
            <React.Fragment key={item.envId}>
              <tr
                className={selectedChild === item.envId ? styles.activeRow : ""}
                onClick={() =>
                  setSelectedChild(
                    selectedChild === item.envId ? null : item.envId,
                  )
                }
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
                        onClick={() => saveEdit(item.envId)}
                      >
                        💾
                      </button>
                    ) : (
                      <button
                        className={styles.iconBtn}
                        onClick={() => startEdit(item)}
                      >
                        ✏️
                      </button>
                    )}

                    <button
                      className={`${styles.iconBtn} ${styles.iconDelete}`}
                      onClick={() => deleteChild(item.envId)}
                    >
                      🗑
                    </button>
                  </div>
                </td>
              </tr>

              {selectedChild === item.envId && (
                <tr className={styles.detailRow}>
                  <td colSpan="3">
                    <div className={styles.detailBox}>
                      <p>등록자 : {item.envCreateId}</p>

                      <p>등록일 : {item.envCreateDate}</p>

                      <p>수정자 : {item.envModifyId ?? "-"}</p>

                      <p>수정일 : {item.envModifyDate ?? "-"}</p>
                    </div>
                  </td>
                </tr>
              )}
            </React.Fragment>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ENVChild;
