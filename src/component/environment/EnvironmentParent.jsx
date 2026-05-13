import { useState } from "react";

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

    const isDuplicate = parentList.some((item) => item.id === id);
    if (isDuplicate) {
      alert("이미 사용중인 아이디입니다. 다른 아이디를 입력하세요");
      return;
    }

    const newParent = {
      id,
      name,
    };

    addParent(newParent);

    setSelectedParent("");

    setId("");
    setName("");
  };

  const startEdit = (item) => {
    setEditingId(item.id);
    setEditName(item.name);
  };

  const saveEdit = (id) => {
    updateParent(id, editName);

    setEditingId(null);
    setEditName("");
  };

  return (
    <div className="left-panel">
      <div className="card">
        <h2>상위 분류</h2>

        <div className="search-area">
          <div className="form-group">
            <label>환경 변수 ID</label>

            <input
              type="text"
              placeholder="ID를 입력하세요"
              maxLength={4}
              value={id}
              onChange={(e) => setId(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>환경 변수명</label>

            <input
              type="text"
              placeholder="변수명을 입력하세요"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <button className="blue-btn" onClick={handleAdd}>
            + 추가
          </button>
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
            {parentList.map((item) => (
              <tr
                key={item.id}
                className={selectedParent === item.id ? "active-row" : ""}
                onClick={() => setSelectedParent(item.id)}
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
                        onClick={(e) => {
                          e.stopPropagation();
                          saveEdit(item.id);
                        }}
                      >
                        💾
                      </button>
                    ) : (
                      <button
                        className="icon-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          startEdit(item);
                        }}
                      >
                        ✏️
                      </button>
                    )}

                    <button
                      className="icon-btn icon-delete"
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteParent(item.id);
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
