import { useState } from "react";

function ENVAddchild({
  selectedParentName,
  selectedParent,
  addChild,
  childList,
  setSelectedChild,
}) {
  const [id, setId] = useState("");
  const [name, setName] = useState("");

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

    const isDuplicate = childList.some((item) => item.id === id);

    if (isDuplicate) {
      alert("이미 사용중인 아이디입니다");
      return;
    }

    const newChild = {
      id,
      name,
      writer: "관리자",
      regDate: new Date().toLocaleString(),
      modifier: "-",
      modDate: "-",
      parentId: selectedParent,
    };

    addChild(newChild);

    setSelectedChild("");

    setId("");
    setName("");
  };

  return (
    <div className="card add-card">
      <h2>
        하위 분류 추가
        <span>{selectedParentName}</span>
      </h2>

      <div className="add-form">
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
    </div>
  );
}

export default ENVAddchild;
