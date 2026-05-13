import { useState } from "react";

import ENVParent from "./EnvironmentParent.jsx";
import ENVChild from "./EnvironmentChild.jsx";
import ENVAddchild from "./EnvironmentAddchild.jsx";

import "./Environment.css";

function ENVMain() {
  const [selectedParent, setSelectedParent] = useState();
  const [selectedChild, setSelectedChild] = useState("");

  const [parentList, setParentList] = useState([
    {
      id: "0100",
      name: "설문 유형",
    },
    {
      id: "0200",
      name: "문의 유형",
    },
  ]);

  const [childList, setChildList] = useState([
    {
      id: "0101",
      name: "척도형",
      writer: "관리자A",
      regDate: "2026-06-11 14:04:14",
      modifier: "관리자B",
      modDate: "2026-07-11 09:05:37",
      parentId: "0100",
    },
    {
      id: "0102",
      name: "직접입력형",
      writer: "관리자A",
      regDate: "2026-06-11 14:04:14",
      modifier: "관리자B",
      modDate: "2026-07-11 09:05:37",
      parentId: "0100",
    },
    {
      id: "0103",
      name: "선택형",
      writer: "관리자A",
      regDate: "2026-06-11 14:04:14",
      modifier: "관리자B",
      modDate: "2026-07-11 09:05:37",
      parentId: "0100",
    },
    {
      id: "0199",
      name: "기타",
      writer: "관리자A",
      regDate: "2026-06-11 14:04:14",
      modifier: "관리자B",
      modDate: "2026-07-11 09:05:37",
      parentId: "0100",
    },
    {
      id: "0201",
      name: "이메일 문의",
      writer: "관리자A",
      regDate: "2026-06-11 14:04:14",
      modifier: "관리자B",
      modDate: "2026-07-11 09:05:37",
      parentId: "0200",
    },
    {
      id: "0202",
      name: "전화 문의",
      writer: "관리자A",
      regDate: "2026-06-11 14:04:14",
      modifier: "관리자B",
      modDate: "2026-07-11 09:05:37",
      parentId: "0200",
    },
    {
      id: "0203",
      name: "방문 문의",
      writer: "관리자A",
      regDate: "2026-06-11 14:04:14",
      modifier: "관리자B",
      modDate: "2026-07-11 09:05:37",
      parentId: "0200",
    },
    {
      id: "0204",
      name: "기타 문의",
      writer: "관리자A",
      regDate: "2026-06-11 14:04:14",
      modifier: "관리자B",
      modDate: "2026-07-11 09:05:37",
      parentId: "0200",
    },
  ]);

  const addParent = (newParent) => {
    const updatedList = [...parentList, newParent].sort(
      (a, b) => Number(a.id) - Number(b.id),
    );
    setParentList(updatedList);
  };

  const deleteParent = (id) => {
    const filteredParent = parentList.filter((item) => item.id !== id);

    const filteredChild = childList.filter((item) => item.parentId !== id);

    setParentList(filteredParent);
    setChildList(filteredChild);

    if (selectedParent === id) {
      setSelectedParent("");
      setSelectedChild("");
    }
  };

  const updateParent = (id, newName) => {
    const updatedList = parentList.map((item) =>
      item.id === id
        ? {
            ...item,
            name: newName,
          }
        : item,
    );

    setParentList(updatedList);
  };

  const addChild = (newChild) => {
    const updatedList = [...childList, newChild].sort(
      (a, b) => Number(a.id) - Number(b.id),
    );
    setChildList(updatedList);
  };

  const deleteChild = (id) => {
    const filtered = childList.filter((item) => item.id !== id);

    setChildList(filtered);
  };

  const updateChild = (id, newName) => {
    const updatedList = childList.map((item) =>
      item.id === id
        ? {
            ...item,
            name: newName,
            modifier: "수정자",
            modDate: new Date().toLocaleString(),
          }
        : item,
    );

    setChildList(updatedList);
  };

  const filteredChildList = childList.filter(
    (item) => item.parentId === selectedParent,
  );

  const selectedParentName = parentList.find(
    (item) => item.id === selectedParent,
  )?.name;

  return (
    <div className="wrapper">
      <div className="title-area">
        <h1>환경 변수 관리</h1>

        <p>시스템에서 사용하는 환경 변수를 관리합니다.</p>
      </div>

      <div className="content-area">
        <ENVParent
          parentList={parentList}
          selectedParent={selectedParent}
          setSelectedParent={setSelectedParent}
          addParent={addParent}
          deleteParent={deleteParent}
          updateParent={updateParent}
        />

        <div className="right-panel">
          <ENVChild
            selectedParentName={selectedParentName}
            filteredChildList={filteredChildList}
            deleteChild={deleteChild}
            updateChild={updateChild}
            selectedChild={selectedChild}
            setSelectedChild={setSelectedChild}
          />

          <ENVAddchild
            selectedParentName={selectedParentName}
            selectedParent={selectedParent}
            addChild={addChild}
            childList={childList}
            setSelectedChild={setSelectedChild}
          />
        </div>
      </div>
    </div>
  );
}

export default ENVMain;
