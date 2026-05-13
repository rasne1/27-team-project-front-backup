import { useState } from "react";

function ENVChild({
  selectedParentName,
  filteredChildList,
  deleteChild,
  updateChild,
  selectedChild,
  setSelectedChild,
}) {
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");

  const startEdit = (item) => {
    setEditingId(item.id);
    setEditName(item.name);
  };

  const saveEdit = (id) => {
    updateChild(id, editName);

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
          {filteredChildList.map((item) => (
            <>
              <tr
                key={item.id}
                className={selectedChild === item.id ? "active-row" : ""}
                onClick={() =>
                  setSelectedChild(selectedChild === item.id ? null : item.id)
                }
              >
                <td>{item.id}</td>

                <td>
                  {editingId === item.id ? (
                    <input
                      type="text"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                    />
                  ) : (
                    item.name
                  )}
                </td>

                <td>
                  <div className="icon-group">
                    {editingId === item.id ? (
                      <button
                        className="icon-btn"
                        onClick={() => saveEdit(item.id)}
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
                      onClick={() => deleteChild(item.id)}
                    >
                      🗑
                    </button>
                  </div>
                </td>
              </tr>

              {selectedChild === item.id && (
                <tr className="detail-row">
                  <td colSpan="3">
                    <div className="detail-box">
                      <p>등록자 : {item.writer}</p>
                      <p>등록일 : {item.regDate}</p>
                      <p>수정자 : {item.modifier}</p>
                      <p>수정일 : {item.modDate}</p>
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
