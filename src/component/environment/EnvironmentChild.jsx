import { useState } from "react";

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
    <div className="card">
      <div className="top-header">
        <h2>
          하위 분류
          <span>{selectedParentName}</span>
        </h2>

        <div className="search-box">
          <input type="text" placeholder="환경 변수명 검색" />

          <button>🔍</button>
        </div>
      </div>

      <table>
        <thead>
          <tr>
            <th>환경 변수 ID</th>
            <th>환경 변수명</th>
            <th>관리</th>
          </tr>
        </thead>

        <tbody>
          {childList.map((item) => (
            <>
              <tr
                key={item.envId}
                className={selectedChild === item.envId ? "active-row" : ""}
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
                  <div className="icon-group">
                    {editingId === item.envId ? (
                      <button
                        className="icon-btn"
                        onClick={() => saveEdit(item.envId)}
                      >
                        💾
                      </button>
                    ) : (
                      <button
                        className="icon-btn"
                        onClick={() => startEdit(item)}
                      >
                        ✏️
                      </button>
                    )}

                    <button
                      className="icon-btn icon-delete"
                      onClick={() => deleteChild(item.envId)}
                    >
                      🗑
                    </button>
                  </div>
                </td>
              </tr>

              {selectedChild === item.envId && (
                <tr className="detail-row">
                  <td colSpan="3">
                    <div className="detail-box">
                      <p>등록자 : {item.envCreateId}</p>

                      <p>등록일 : {item.envCreateDate}</p>

                      <p>수정자 : {item.envModifyId ?? "-"}</p>

                      <p>수정일 : {item.envModifyDate ?? "-"}</p>
                    </div>
                  </td>
                </tr>
              )}
            </>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ENVChild;
